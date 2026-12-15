// Slide 5 (Bloco 2) - src/produtos/produtos.service.ts: findByIdAndUpdate com $set, new: true e runValidators: true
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
    if (!isValidObjectId(id)) {
      throw new BadRequestException('ID inválido');
    }
    const produto = await this.produtoModel.findById(id).select('-__v').exec();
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

  // Slide 5: Atualização parcial com findByIdAndUpdate + $set + { new: true, runValidators: true }!
  async atualizar(id: string, dados: UpdateProdutoDto) {
    if (!isValidObjectId(id)) {                                  // Evita CastError (500) se id for "abc"
      throw new BadRequestException('ID inválido');
    }
    try {
      const produto = await this.produtoModel
        .findByIdAndUpdate(
          id,                                                    // 1. Qual documento alterar (pelo _id)
          { $set: dados },                                       // 2. Só os campos enviados no body (preserva o resto!)
          { new: true, runValidators: true },                    // 3. Devolve o documento NOVO + roda validações do Schema!
        )
        .select('-__v')                                          // Esconde __v da resposta
        .exec();

      if (!produto) {
        throw new NotFoundException('Não encontrado');           // 404 se o id não existir no banco!
      }
      return produto;                                            // Devolve o produto já atualizado (updatedAt renovado!)
    } catch (erro: any) {
      if (erro?.name === 'ValidationError') {                    // Caso viole min/enum do Schema Mongoose
        const msgs = Object.values(erro.errors).map((e: any) => e.message);
        throw new BadRequestException(msgs);
      }
      throw erro;                                                // Re-lança NotFoundException / BadRequestException
    }
  }
}
