// Slides 10 e 11 (Bloco 4) - GABARITO COMPLETO: Controle de Estoque ($set, $inc, Logger) + Baixa Segura ($gte)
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

  async listar() {
    return this.produtoModel.find({ ativo: true }).select('-__v').exec();
  }

  async buscar(id: string) {
    if (!isValidObjectId(id)) throw new BadRequestException('ID inválido');
    const produto = await this.produtoModel.findById(id).select('-__v').exec();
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

  // Slide 10 (Passo 1): PATCH /produtos/:id com $set, { new: true, runValidators: true } e 404
  async atualizar(id: string, dados: UpdateProdutoDto) {
    if (!isValidObjectId(id)) throw new BadRequestException('ID inválido');
    try {
      const produto = await this.produtoModel
        .findByIdAndUpdate(
          id,
          { $set: dados },                                       // Atualiza somente os campos enviados
          { new: true, runValidators: true },                    // Devolve o novo documento + valida min/enum
        )
        .select('-__v')
        .exec();

      if (!produto) throw new NotFoundException('Não encontrado');
      return produto;
    } catch (erro: any) {
      if (erro?.name === 'ValidationError') {
        const msgs = Object.values(erro.errors).map((e: any) => e.message);
        throw new BadRequestException(msgs);
      }
      throw erro;
    }
  }

  // Slide 10 (Passos 3 e 4): PATCH /produtos/:id/estoque com $inc e alerta Logger se estoque < 5!
  async movimentarEstoque(id: string, quantidade: number) {
    if (!isValidObjectId(id)) throw new BadRequestException('ID inválido');
    const produto = await this.produtoModel
      .findByIdAndUpdate(
        id,
        { $inc: { estoque: quantidade } },                       // Soma ou subtrai atomicamente
        { new: true, runValidators: true },
      )
      .select('-__v')
      .exec();

    if (!produto) throw new NotFoundException('Não encontrado');

    if (produto.estoque < 5) {
      this.logger.warn(`Atenção: estoque crítico (${produto.nome}: ${produto.estoque})`);
    }
    return produto;
  }

  // Slide 11 (Desafio Extra - Itens 1 e 2): Estoque NUNCA negativo!
  // Usa findOneAndUpdate com filtro { _id: id, estoque: { $gte: quantidade } }:
  // A verificação e o desconto acontecem juntos, atomicamente no MongoDB!
  async darBaixaEstoque(id: string, quantidade: number) {
    if (!isValidObjectId(id)) throw new BadRequestException('ID inválido');

    const produto = await this.produtoModel
      .findOneAndUpdate(
        { _id: id, estoque: { $gte: quantidade } },              // Só casa SE o produto existir E tiver estoque >= quantidade!
        { $inc: { estoque: -quantidade } },                      // Desconta o valor positivo enviado
        { new: true },
      )
      .select('-__v')
      .exec();

    if (!produto) {
      // Se o produto nem existir no banco, avisamos 404; se existir mas não tiver saldo, devolvemos 400 "Estoque insuficiente"!
      const existe = await this.produtoModel.exists({ _id: id });
      if (!existe) throw new NotFoundException('Não encontrado');
      throw new BadRequestException('Estoque insuficiente');     // Slide 11 (Item 2)
    }

    if (produto.estoque < 5) {
      this.logger.warn(`Atenção: estoque crítico (${produto.nome}: ${produto.estoque})`);
    }
    return produto;
  }

  // Slide 8: PUT /produtos/:id -> Substituição completa com findOneAndReplace
  async substituir(id: string, dados: CreateProdutoDto) {
    if (!isValidObjectId(id)) throw new BadRequestException('ID inválido');
    try {
      const produto = await this.produtoModel
        .findOneAndReplace(
          { _id: id },
          dados,
          { new: true, runValidators: true },
        )
        .select('-__v')
        .exec();

      if (!produto) throw new NotFoundException('Não encontrado');
      return produto;
    } catch (erro: any) {
      if (erro?.code === 11000) throw new ConflictException('Código já cadastrado');
      if (erro?.name === 'ValidationError') {
        const msgs = Object.values(erro.errors).map((e: any) => e.message);
        throw new BadRequestException(msgs);
      }
      throw erro;
    }
  }
}
