// Slides 7, 9 e 10 (Bloco 3) - src/produtos/produtos.service.ts: Comparação de sem populate, populate completo e população seletiva!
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
import type { CreateProdutoDto, UpdateProdutoDto } from './schemas/produto-zod.schema.js';

@Injectable()
export class ProdutosService {
  private readonly logger = new Logger(ProdutosService.name);

  constructor(
    @InjectModel(Produto.name) private produtoModel: Model<Produto>,
  ) {}

  // Slide 7 e 9 (RECOMENDADO — População seletiva!):
  // Traz apenas '_id' e 'nome' da fabricante (resposta leve, sem problema N+1!).
  async listar(q: Record<string, string> = {}) {
    const filtro = { ativo: true };
    const pagina = Math.max(1, Number(q.pagina ?? 1) || 1);
    const limite = Math.min(Math.max(1, Number(q.limite ?? 10) || 10), 50);

    const [itens, total] = await Promise.all([
      this.produtoModel
        .find(filtro)
        .sort({ preco: 1, _id: 1 })
        .skip((pagina - 1) * limite)
        .limit(limite)
        .populate('fabricante', 'nome')                          // População seletiva: só { _id, nome } da fabricante!
        .select('-__v')
        .exec(),
      this.produtoModel.countDocuments(filtro),
    ]);

    const paginas = Math.ceil(total / limite);
    return { pagina, limite, total, paginas, itens };
  }

  // Slide 7 (Comparação 1 — SEM populate): devolve apenas o "RG" ("fabricante": "66a1f...")
  listarSemPopulate() {
    return this.produtoModel.find({ ativo: true }).select('-__v').exec();
  }

  // Slide 7 (Comparação 2 — COM populate completo): traz TODOS os campos da fabricante (nome, pais, site, timestamps...)
  listarComPopulateCompleto() {
    return this.produtoModel
      .find({ ativo: true })
      .populate('fabricante')                                    // Sem 2º argumento -> traz tudo da fabricante!
      .select('-__v')
      .exec();
  }

  // Na tela de detalhe de 1 produto, faz sentido trazer mais campos da fabricante ('nome pais site')!
  async buscar(id: string) {
    if (!isValidObjectId(id)) throw new BadRequestException('ID inválido');
    const produto = await this.produtoModel
      .findById(id)
      .populate('fabricante', 'nome pais site')                  // População seletiva com 3 campos
      .select('-__v')
      .exec();
    if (!produto) throw new NotFoundException('Não encontrado');
    return produto;
  }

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

  async atualizar(id: string, dados: UpdateProdutoDto) {
    if (!isValidObjectId(id)) throw new BadRequestException('ID inválido');
    const produto = await this.produtoModel
      .findByIdAndUpdate(id, { $set: dados }, { new: true, runValidators: true })
      .populate('fabricante', 'nome')
      .select('-__v')
      .exec();
    if (!produto) throw new NotFoundException('Não encontrado');
    return produto;
  }
}
