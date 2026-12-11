// Slides 5, 6 e 7 (Bloco 2) - src/produtos/produtos.service.ts: find(), findById(), findOne() e filtros da URL
import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { Produto } from './schemas/produto.schema.js';
import type { CreateProdutoDto } from './schemas/produto-zod.schema.js';

@Injectable()
export class ProdutosService {
  private readonly logger = new Logger(ProdutosService.name);

  constructor(
    @InjectModel(Produto.name) private produtoModel: Model<Produto>,
  ) {}

  // Slides 5, 6 e 7: Busca com filtros opcionais vindos da URL (?categoria=EPI&busca=luva&precoMax=50)
  listar(q: Record<string, string> = {}) {
    const filtro: Record<string, any> = { ativo: true };         // Base: traz somente produtos ativos!

    // 1. Operador de igualdade ($eq implícito): ?categoria=EPI
    if (q.categoria) {
      filtro.categoria = q.categoria;
    }

    // 2. Operador $in (lista de categorias separadas por vírgula): ?categorias=EPI,Ferramentas
    if (q.categorias) {
      const lista = q.categorias.split(',').map((c) => c.trim()).filter(Boolean);
      if (lista.length > 0) {
        filtro.categoria = { $in: lista };                       // Slide 7: { categoria: { $in: ['EPI', 'Ferramentas'] } }
      }
    }

    // 3. Operador $regex com $options: 'i' (busca parcial sem ligar para maiúsculas/minúsculas): ?busca=luva
    if (q.busca) {
      filtro.nome = { $regex: q.busca, $options: 'i' };          // Acha "Luva", "LUVA" e "Luva de raspa"!
    }

    // 4. Operadores numéricos $gte e $lte (SEMPRE converter query string com Number()!): ?precoMin=20&precoMax=50
    if (q.precoMin || q.precoMax) {
      filtro.preco = {};
      if (q.precoMin) filtro.preco.$gte = Number(q.precoMin);    // Maior ou igual (Slide 7)
      if (q.precoMax) filtro.preco.$lte = Number(q.precoMax);    // Menor ou igual (Slide 6 e 7)
    }

    // 5. Operador $gt (maior que 0): ?emEstoque=true
    if (q.emEstoque === 'true') {
      filtro.estoque = { $gt: 0 };                               // Slide 7: { estoque: { $gt: 0 } }
    }

    return this.produtoModel.find(filtro).exec();                // Executa a consulta no MongoDB!
  }

  // Slide 5: Busca 1 único documento pelo _id (e devolve 404 se não existir)
  async buscar(id: string) {
    // Slide 11 (Linha 1): se o id não for um ObjectId válido (ex.: "abc"), devolve 400 em vez de estourar CastError (500)
    if (!isValidObjectId(id)) {
      throw new BadRequestException('ID inválido');
    }
    const produto = await this.produtoModel.findById(id).exec();
    if (!produto) {
      throw new NotFoundException('Não encontrado');             // HTTP 404 Not Found
    }
    return produto;
  }

  // Slide 5: Busca 1 único documento por um campo único (codigo) usando findOne()
  async buscarPorCodigo(codigo: string) {
    const produto = await this.produtoModel
      .findOne({ codigo: codigo.toUpperCase() })                 // Converte para MAIÚSCULAS como no Schema
      .exec();
    if (!produto) {
      throw new NotFoundException('Não encontrado');
    }
    return produto;
  }

  // Mantemos criar() e criarVarios() da Aula 21 para popular o banco rapidamente pelo Thunder Client se desejar
  async criar(dados: CreateProdutoDto) {
    try {
      return await this.produtoModel.create(dados);
    } catch (erro: any) {
      if (erro?.code === 11000) throw new ConflictException('Código já cadastrado');
      if (erro?.name === 'ValidationError') {
        const msgs = Object.values(erro.errors).map((e: any) => e.message);
        throw new BadRequestException(msgs);
      }
      this.logger.error('Falha ao criar produto', erro?.stack);
      throw new InternalServerErrorException('Erro ao salvar');
    }
  }

  async criarVarios(lista: CreateProdutoDto[]) {
    try {
      const criados = await this.produtoModel.insertMany(lista, { ordered: false });
      return { criados: criados.length };
    } catch (erro: any) {
      if (erro?.code === 11000) {
        const inseridos = Array.isArray(erro.insertedDocs) ? erro.insertedDocs.length : 0;
        if (inseridos > 0) return { criados: inseridos };
        throw new ConflictException('Todos os códigos informados já estão cadastrados');
      }
      this.logger.error('Falha ao criar produtos em lote', erro?.stack);
      throw new InternalServerErrorException('Erro ao salvar lote');
    }
  }
}
