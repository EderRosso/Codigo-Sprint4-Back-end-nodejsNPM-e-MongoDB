// Slides 5 e 6 (Bloco 2) - src/produtos/produtos.service.ts: Hard delete com regras de negócio (404, 403 e 400)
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
import { Produto } from './schemas/produto.schema.js';
import type { CreateProdutoDto } from './schemas/produto-zod.schema.js';

@Injectable()
export class ProdutosService {
  private readonly logger = new Logger(ProdutosService.name);

  constructor(
    @InjectModel(Produto.name) private produtoModel: Model<Produto>,
  ) {}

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

  // Slides 5 e 6: Primeiro confira TUDO, só depois apague fisicamente com findByIdAndDelete!
  async remover(id: string) {
    if (!isValidObjectId(id)) {                                  // Evita CastError (500) se id for malformado
      throw new BadRequestException('ID inválido');
    }

    // 1. Existe no banco? Se não existir -> 404 Not Found!
    const produto = await this.produtoModel.findById(id).exec();
    if (!produto) {
      throw new NotFoundException('Não encontrado');
    }

    // 2. Slide 6: É um item protegido? Se for -> 403 Forbidden (nem um clique errado apaga!)
    if (produto.protegido) {
      throw new ForbiddenException('Item protegido');
    }

    // 3. Slide 5: Ainda tem estoque positivo? Se tiver -> 400 Bad Request!
    if (produto.estoque > 0) {
      throw new BadRequestException('Ainda há itens em estoque');
    }

    // 4. Passou em todas as regras: agora sim remove definitivamente do disco!
    // Não retorna nada -> combinado com @HttpCode(204), devolve 204 No Content sem corpo!
    await this.produtoModel.findByIdAndDelete(id).exec();
  }
}
