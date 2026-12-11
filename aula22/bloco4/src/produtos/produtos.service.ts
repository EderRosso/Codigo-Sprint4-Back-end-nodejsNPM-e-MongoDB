// Slides 12 e 13 (Bloco 4) - GABARITO COMPLETO: Catálogo Paginado + Ordem/Campos do Cliente + Teto de 50!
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

  // Monta o filtro dinâmico reaproveitado em find() e countDocuments()!
  private montarFiltro(q: Record<string, string> = {}) {
    const filtro: Record<string, any> = { ativo: true };

    if (q.categoria) {
      filtro.categoria = q.categoria;                            // Igualdade exata (ex.: EPI)
    }

    if (q.categorias) {
      const lista = q.categorias.split(',').map((c) => c.trim()).filter(Boolean);
      if (lista.length > 0) filtro.categoria = { $in: lista };   // Operador $in (ex.: EPI,Ferramentas)
    }

    if (q.busca) {
      filtro.nome = { $regex: q.busca, $options: 'i' };          // Busca parcial sem diferenciar maiúsculas/minúsculas
    }

    if (q.precoMin || q.precoMax) {
      filtro.preco = {};
      if (q.precoMin) filtro.preco.$gte = Number(q.precoMin);    // Maior ou igual (Number obrigatório!)
      if (q.precoMax) filtro.preco.$lte = Number(q.precoMax);    // Menor ou igual (Number obrigatório!)
    }

    if (q.emEstoque === 'true') {
      filtro.estoque = { $gt: 0 };                               // Somente itens com estoque > 0
    }

    return filtro;
  }

  // Slides 12 e 13: Catálogo paginado completo com filtros, ordem dinâmica, campos dinâmicos e teto de 50!
  async listar(q: Record<string, string> = {}) {
    const filtro = this.montarFiltro(q);

    // 1. Paginação segura (evita skip(NaN) e garante página >= 1)
    const pagina = Math.max(1, Number(q.pagina ?? 1) || 1);

    // 2. Slide 13 (Desafio Extra - Item 3): Proteção contra ?limite=100000 -> teto máximo de 50 itens!
    const limite = Math.min(Math.max(1, Number(q.limite ?? 5) || 5), 50);

    // 3. Slide 13 (Desafio Extra - Item 1): ?ordem=preco ou ?ordem=-preco (padrão: 'preco' crescente)
    //    Acrescentamos '_id' no final como critério de desempate para a ordem nunca pular entre páginas (Slide 11)!
    const ordemBase = q.ordem?.trim() || 'preco';
    const ordem = `${ordemBase} _id`;

    // 4. Slide 13 (Desafio Extra - Item 2): ?campos=nome,preco -> 'nome preco' | padrão esconde __v ('-__v')
    const campos = q.campos?.trim()
      ? q.campos
          .split(',')
          .map((c) => c.trim())
          .filter(Boolean)
          .join(' ')
      : '-__v';

    // 5. Slide 10 e 12: Busca a página atual e conta o total EM PARALELO com Promise.all!
    const [itens, total] = await Promise.all([
      this.produtoModel
        .find(filtro)
        .sort(ordem)                                             // Aceita 'preco _id', '-preco _id', 'nome _id', etc.
        .skip((pagina - 1) * limite)                             // Conta da página: pula os itens das páginas anteriores
        .limit(limite)                                           // Traz no máximo 'limite' (<= 50)
        .select(campos)                                          // Só os campos pedidos ou tudo menos __v
        .exec(),
      this.produtoModel.countDocuments(filtro),                  // Total de documentos que atendem ao filtro
    ]);

    const paginas = Math.ceil(total / limite);                   // Total de páginas arredondado para cima
    return { pagina, limite, total, paginas, itens };            // Resultado esperado do Slide 12!
  }

  // Slide 12 (Passo 5): GET /produtos/:id com findById(), proteção contra CastError e 404 NotFoundException!
  async buscar(id: string) {
    if (!isValidObjectId(id)) {
      throw new BadRequestException('ID inválido');              // 400 se o id não for ObjectId (ex.: "abc")
    }
    const produto = await this.produtoModel.findById(id).select('-__v').exec();
    if (!produto) {
      throw new NotFoundException('Não encontrado');             // 404 se o id válido não existir na coleção
    }
    return produto;
  }

  // Slide 5: GET /produtos/codigo/:codigo com findOne() e 404
  async buscarPorCodigo(codigo: string) {
    const produto = await this.produtoModel
      .findOne({ codigo: codigo.toUpperCase() })
      .select('-__v')
      .exec();
    if (!produto) {
      throw new NotFoundException('Não encontrado');
    }
    return produto;
  }

  // Rotas de escrita da Aula 21 mantidas para facilitar o cadastro dos 10 produtos iniciais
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
