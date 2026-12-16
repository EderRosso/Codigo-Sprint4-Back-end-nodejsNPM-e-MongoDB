// Slides 11 e 12 (Bloco 4) - GABARITO COMPLETO: GET /produtos com populate seletivo + validação 404 do fabricante no POST/PATCH!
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
import { Fabricante } from '../fabricantes/schemas/fabricante.schema.js';
import { Produto } from './schemas/produto.schema.js';
import type { CreateProdutoDto, UpdateProdutoDto } from './schemas/produto-zod.schema.js';

@Injectable()
export class ProdutosService {
  private readonly logger = new Logger(ProdutosService.name);

  constructor(
    @InjectModel(Produto.name) private produtoModel: Model<Produto>,
    @InjectModel(Fabricante.name) private fabricanteModel: Model<Fabricante>, // Slide 12 (Item 2): checa se fabricante existe!
  ) {}

  // Slide 11 (Passo 5): GET /produtos paginado com populate('fabricante', 'nome')!
  async listar(q: Record<string, string> = {}) {
    const filtro: Record<string, any> = { ativo: true };
    if (q.categoria) filtro.categoria = q.categoria;
    if (q.busca) filtro.nome = { $regex: q.busca, $options: 'i' };

    const pagina = Math.max(1, Number(q.pagina ?? 1) || 1);
    const limite = Math.min(Math.max(1, Number(q.limite ?? 10) || 10), 50);

    const [itens, total] = await Promise.all([
      this.produtoModel
        .find(filtro)
        .sort({ preco: 1, _id: 1 })
        .skip((pagina - 1) * limite)
        .limit(limite)
        .populate('fabricante', 'nome')                          // População seletiva: { _id, nome }!
        .select('-__v')
        .exec(),
      this.produtoModel.countDocuments(filtro),
    ]);

    const paginas = Math.ceil(total / limite);
    return { pagina, limite, total, paginas, itens };            // Resultado esperado do Slide 11!
  }

  async buscar(id: string) {
    if (!isValidObjectId(id)) throw new BadRequestException('ID inválido');
    const produto = await this.produtoModel
      .findById(id)
      .populate('fabricante', 'nome pais site')                  // Na tela de detalhes, trazemos nome, pais e site!
      .select('-__v')
      .exec();
    if (!produto) throw new NotFoundException('Não encontrado');
    return produto;
  }

  // Slide 12 (Desafio Extra - Item 2): Antes de salvar o produto, confere se o fabricante existe (404 se não!)
  async criar(dados: CreateProdutoDto) {
    if (dados.fabricante) {
      const existe = await this.fabricanteModel.exists({ _id: dados.fabricante });
      if (!existe) {
        throw new NotFoundException('Fabricante não encontrada'); // Evita salvar produto com fabricante: null no populate!
      }
    }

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

  // Slide 11 (Passo 4) + Slide 12 (Item 2): Liga produto existente a um fabricante via PATCH (validando 404!)
  async atualizar(id: string, dados: UpdateProdutoDto) {
    if (!isValidObjectId(id)) throw new BadRequestException('ID inválido');

    if (dados.fabricante) {
      const existe = await this.fabricanteModel.exists({ _id: dados.fabricante });
      if (!existe) {
        throw new NotFoundException('Fabricante não encontrada');
      }
    }

    const produto = await this.produtoModel
      .findByIdAndUpdate(
        id,
        { $set: dados },
        { new: true, runValidators: true },
      )
      .populate('fabricante', 'nome')
      .select('-__v')
      .exec();

    if (!produto) throw new NotFoundException('Não encontrado');
    return produto;
  }
}
