// Slides 11 e 12 (Bloco 4) - GABARITO COMPLETO: Exclusão segura + Lixeira real (listar e esvaziar > 30 dias com deleteMany)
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
    @InjectModel(Pedido.name) private pedidoModel: Model<Pedido>,
  ) {}

  // Listagem principal: devolve SOMENTE os produtos ativos (esconde arquivados!)
  listar() {
    return this.produtoModel.find({ ativo: true }).select('-__v').exec();
  }

  // Slide 12 (Desafio Extra - Item 1): Lista SOMENTE os produtos arquivados na lixeira ({ ativo: false })!
  lixeira() {
    return this.produtoModel.find({ ativo: false }).select('-__v').exec();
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

  // Slide 11 (Passos 1, 2 e 3) + Slide 9: Hard delete seguro (404 -> 403 -> 400 -> 409 -> findByIdAndDelete -> 204!)
  async remover(id: string) {
    if (!isValidObjectId(id)) throw new BadRequestException('ID inválido');

    const produto = await this.produtoModel.findById(id).exec();
    if (!produto) {
      throw new NotFoundException('Não encontrado');             // 404
    }
    if (produto.protegido) {
      throw new ForbiddenException('Item protegido');            // 403
    }
    if (produto.estoque > 0) {
      throw new BadRequestException('Ainda há itens em estoque'); // 400
    }

    const usado = await this.pedidoModel.exists({ 'itens.produto': id });
    if (usado) {
      throw new ConflictException('Produto usado em pedidos');   // 409 (evita registro órfão!)
    }

    await this.produtoModel.findByIdAndDelete(id).exec();        // Sucesso -> Controller devolve 204 No Content
  }

  // Slide 11 (Passo 4): Soft delete -> marca ativo: false e excluidoEm: new Date()
  async arquivar(id: string) {
    if (!isValidObjectId(id)) throw new BadRequestException('ID inválido');
    const produto = await this.produtoModel
      .findByIdAndUpdate(
        id,
        { $set: { ativo: false, excluidoEm: new Date() } },
        { new: true },
      )
      .select('-__v')
      .exec();

    if (!produto) throw new NotFoundException('Não encontrado');
    return produto;
  }

  // Slide 11 (Passo 4): Restaurar -> busca pelo _id direto, marca ativo: true e remove excluidoEm com $unset
  async restaurar(id: string) {
    if (!isValidObjectId(id)) throw new BadRequestException('ID inválido');
    const produto = await this.produtoModel
      .findByIdAndUpdate(
        id,
        { $set: { ativo: true }, $unset: { excluidoEm: 1 } },
        { new: true },
      )
      .select('-__v')
      .exec();

    if (!produto) throw new NotFoundException('Não encontrado');
    return produto;
  }

  // Slide 12 (Desafio Extra - Item 2): Esvaziar lixeira com deleteMany() para arquivados há mais de 30 dias!
  // Aceita parâmetro 'dias' opcional (padrão = 30 dias, conforme Slide 12; em sala pode testar com ?dias=0!)
  async esvaziarLixeira(dias = 30) {
    const limite = new Date(Date.now() - dias * 24 * 60 * 60 * 1000); // Data de corte (hoje menos N dias)
    const resultado = await this.produtoModel
      .deleteMany({
        ativo: false,                                            // Somente os que estão na lixeira
        protegido: { $ne: true },                                // Nunca apaga item protegido mesmo na lixeira!
        excluidoEm: { $lt: limite },                             // Arquivados ANTES da data limite (mais de 30 dias)
      })
      .exec();

    return {
      removidos: resultado.deletedCount,                         // Quantos documentos foram apagados definitivamente
      corteDias: dias,
    };
  }
}
