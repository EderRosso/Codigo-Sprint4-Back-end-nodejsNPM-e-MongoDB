// Slides 7, 8 e 9 (Bloco 3) - src/produtos/produtos.service.ts: $set (PATCH), $inc (estoque + Logger) e findOneAndReplace (PUT)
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

  // Slide 5 e 8 (PATCH): Atualização parcial com $set (preserva campos que não vieram no body)
  async atualizar(id: string, dados: UpdateProdutoDto) {
    if (!isValidObjectId(id)) throw new BadRequestException('ID inválido');
    try {
      const produto = await this.produtoModel
        .findByIdAndUpdate(
          id,
          { $set: dados },
          { new: true, runValidators: true },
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

  // Slide 7 ($inc): Soma (quantidade positiva) ou subtrai (quantidade negativa) direto no MongoDB de forma atômica!
  async movimentarEstoque(id: string, quantidade: number) {
    if (!isValidObjectId(id)) throw new BadRequestException('ID inválido');
    const produto = await this.produtoModel
      .findByIdAndUpdate(
        id,
        { $inc: { estoque: quantidade } },                       // Operação atômica no servidor MongoDB!
        { new: true, runValidators: true },                      // Devolve documento atualizado + valida regras
      )
      .select('-__v')
      .exec();

    if (!produto) {
      throw new NotFoundException('Não encontrado');
    }

    // Slide 7 e 10: Avisa no log do servidor sempre que o estoque ficar abaixo de 5 unidades!
    if (produto.estoque < 5) {
      this.logger.warn(`Atenção: estoque crítico (${produto.nome}: ${produto.estoque})`);
    }
    return produto;
  }

  // Slide 8 (PUT): Substituição COMPLETA do documento com findOneAndReplace!
  // Atenção: qualquer campo opcional omitido no body do PUT é sobrescrito/removido do documento!
  async substituir(id: string, dados: CreateProdutoDto) {
    if (!isValidObjectId(id)) throw new BadRequestException('ID inválido');
    try {
      const produto = await this.produtoModel
        .findOneAndReplace(
          { _id: id },                                           // Encontra pelo _id
          dados,                                                 // Substitui o documento inteiro pelos dados enviados
          { new: true, runValidators: true },                    // Devolve o novo + valida no Schema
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
