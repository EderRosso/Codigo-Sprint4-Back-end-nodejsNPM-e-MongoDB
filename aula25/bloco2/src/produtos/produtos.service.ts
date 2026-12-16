// Bloco 2 - src/produtos/produtos.service.ts: Produtos salvando garantia (embutida) e fabricante (ObjectId cru, ainda sem populate!)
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

  // No Bloco 2 ainda NÃO usamos .populate(): veja que 'garantia' vem como objeto, mas 'fabricante' vem só como "66a1f..."!
  listar() {
    return this.produtoModel.find({ ativo: true }).select('-__v').exec();
  }

  async criar(dados: CreateProdutoDto) {
    try {
      return await this.produtoModel.create(dados);              // Mongoose converte o texto do fabricante em ObjectId!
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
      .select('-__v')
      .exec();
    if (!produto) throw new NotFoundException('Não encontrado');
    return produto;
  }
}
