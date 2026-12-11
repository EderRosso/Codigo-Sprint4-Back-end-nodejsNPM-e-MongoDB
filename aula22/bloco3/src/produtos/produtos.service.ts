// Slides 8, 9, 10 e 11 (Bloco 3) - src/produtos/produtos.service.ts: sort, skip, limit, select e Promise.all com countDocuments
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

  // Método auxiliar privado (Slide 10): centraliza a montagem do filtro para usar tanto no find() quanto no countDocuments()!
  private montarFiltro(q: Record<string, string> = {}) {
    const filtro: Record<string, any> = { ativo: true };
    if (q.categoria) filtro.categoria = q.categoria;
    if (q.busca) filtro.nome = { $regex: q.busca, $options: 'i' };
    if (q.precoMax) filtro.preco = { $lte: Number(q.precoMax) };
    return filtro;
  }

  // Slides 8, 9, 10 e 11: Listagem paginada completa com sort, skip, limit, select('-__v') e countDocuments em paralelo!
  async listar(q: Record<string, string> = {}) {
    const filtro = this.montarFiltro(q);

    // Slide 8 + Slide 11 (Linha 3): protege contra ?pagina= vazia ou inválida (evita skip(NaN)!)
    const pagina = Math.max(1, Number(q.pagina ?? 1) || 1);
    const limite = Math.max(1, Number(q.limite ?? 5) || 5);

    // Slide 10: Dispara a busca da página E a contagem total EM PARALELO com Promise.all!
    const [itens, total] = await Promise.all([
      this.produtoModel
        .find(filtro)                                            // 1. Filtra os documentos
        .sort({ preco: 1, _id: 1 })                              // 2. Ordena por preço crescente + desempate por _id (Slide 11!)
        .skip((pagina - 1) * limite)                             // 3. Pula as páginas anteriores (Slide 8: conta da página!)
        .limit(limite)                                           // 4. Traz no máximo 'limite' documentos
        .select('-__v')                                          // 5. Slide 9: esconde o campo interno __v usando '-'
        .exec(),
      this.produtoModel.countDocuments(filtro),                  // Conta quantos documentos batem com o MESMO filtro!
    ]);

    const paginas = Math.ceil(total / limite);                   // Ex.: 10 itens / 5 por página = 2 páginas (11 / 5 = 3!)
    return { pagina, limite, total, paginas, itens };            // Devolve envelope paginado com metadados!
  }

  // Slide 9 (Exemplo didático de projeção positiva com select): devolve SOMENTE nome, preco e categoria!
  listarResumo(q: Record<string, string> = {}) {
    const filtro = this.montarFiltro(q);
    return this.produtoModel
      .find(filtro)
      .sort({ preco: 1, _id: 1 })
      .select('nome preco categoria')                            // Inclusão: traz apenas _id, nome, preco e categoria!
      .exec();
  }

  // Busca 1 produto por _id (com validação para evitar CastError e 404 se não existir)
  async buscar(id: string) {
    if (!isValidObjectId(id)) {
      throw new BadRequestException('ID inválido');
    }
    const produto = await this.produtoModel.findById(id).select('-__v').exec();
    if (!produto) {
      throw new NotFoundException('Não encontrado');
    }
    return produto;
  }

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
