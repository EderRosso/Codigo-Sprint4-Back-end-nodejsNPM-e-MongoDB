// Slides 7, 8, 9 e 10 (Bloco 3) - src/produtos/produtos.service.ts: Soft delete (arquivar/restaurar) + Proteção contra órfãos (409)
import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { Pedido } from '../pedidos/schemas/pedido.schema.js';
import { Produto } from './schemas/produto.schema.js';
import type { CreateProdutoDto } from './schemas/produto-zod.schema.js';

@Injectable()
export class ProdutosService {
  private readonly logger = new Logger(ProdutosService.name);

  constructor(
    @InjectModel(Produto.name) private produtoModel: Model<Produto>,
    @InjectModel(Pedido.name) private pedidoModel: Model<Pedido>, // Slide 9: usado para checar se o produto está em algum pedido!
  ) {}

  // Slide 7 e 10 (Linha 3): A listagem normal SEMPRE filtra { ativo: true } para esconder itens da lixeira!
  listar() {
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

  // Slides 5, 6 e 9: Hard delete com TODAS as travas: 404 (inexistente), 403 (protegido), 400 (estoque > 0) e 409 (órfão!)
  async remover(id: string) {
    if (!isValidObjectId(id)) throw new BadRequestException('ID inválido');

    const produto = await this.produtoModel.findById(id).exec();
    if (!produto) {
      throw new NotFoundException('Não encontrado');             // 404 Not Found
    }
    if (produto.protegido) {
      throw new ForbiddenException('Item protegido');            // 403 Forbidden
    }
    if (produto.estoque > 0) {
      throw new BadRequestException('Ainda há itens em estoque'); // 400 Bad Request
    }

    // Slide 9 (Proteção contra Registros Órfãos): alguém usa este produto em algum pedido?
    const usado = await this.pedidoModel.exists({ 'itens.produto': id });
    if (usado) {
      throw new ConflictException('Produto usado em pedidos');   // 409 Conflict -> recomenda usar Soft Delete!
    }

    await this.produtoModel.findByIdAndDelete(id).exec();        // Tudo conferido -> apaga de vez!
  }

  // Slide 7 (Soft Delete): excluir = marcar ativo: false e carimbar excluidoEm: new Date()!
  async arquivar(id: string) {
    if (!isValidObjectId(id)) throw new BadRequestException('ID inválido');
    const produto = await this.produtoModel
      .findByIdAndUpdate(
        id,
        { $set: { ativo: false, excluidoEm: new Date() } },      // Sai da vitrine, mas continua salvo no MongoDB!
        { new: true },
      )
      .select('-__v')
      .exec();

    if (!produto) {
      throw new NotFoundException('Não encontrado');
    }
    return produto;
  }

  // Slide 7 e 10 (Linha 4): Restaurar busca pelo _id direto (SEM filtrar ativo: true!) e remove excluidoEm com $unset!
  async restaurar(id: string) {
    if (!isValidObjectId(id)) throw new BadRequestException('ID inválido');
    const produto = await this.produtoModel
      .findByIdAndUpdate(
        id,
        { $set: { ativo: true }, $unset: { excluidoEm: 1 } },    // $unset apaga o campo excluidoEm do documento!
        { new: true },
      )
      .select('-__v')
      .exec();

    if (!produto) {
      throw new NotFoundException('Não encontrado');
    }
    return produto;
  }
}
