// Slides 9 e 10 (Bloco 3) - src/produtos/produtos.service.ts: Tratamento completo de erros do MongoDB/Mongoose
import {
  BadRequestException,                                           // HTTP 400 Bad Request (ValidationError do Mongoose)
  ConflictException,                                             // HTTP 409 Conflict (duplicidade E11000)
  Injectable,
  InternalServerErrorException,                                  // HTTP 500 Internal Server Error (falha inesperada)
  Logger,                                                        // Logger oficial do NestJS para registrar stack no servidor
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Produto } from './schemas/produto.schema.js';
import type { CreateProdutoDto } from './schemas/produto-zod.schema.js';

@Injectable()
export class ProdutosService {
  // Cria um Logger identificado com o nome deste Service (ex.: [ProdutosService])
  private readonly logger = new Logger(ProdutosService.name);

  constructor(
    @InjectModel(Produto.name) private produtoModel: Model<Produto>,
  ) {}

  async listar() {
    return this.produtoModel.find().exec();
  }

  // Slide 9: create() envolvido por try / catch para traduzir erros do banco em HTTP semântico!
  async criar(dados: CreateProdutoDto) {
    try {
      // ⚠️ ATENÇÃO: precisa ser 'return await ...' dentro do try!
      // Sem o 'await' aqui, a exceção do banco escaparia do catch!
      return await this.produtoModel.create(dados);
    } catch (erro: any) {
      // 1. Erro 11000 do MongoDB: violação de índice unique (ex.: codigo repetido!) -> 409 Conflict
      if (erro?.code === 11000) {
        throw new ConflictException('Código já cadastrado');
      }

      // 2. ValidationError do Mongoose: violação de regras do Schema (min, enum, required) -> 400 Bad Request
      if (erro?.name === 'ValidationError') {
        const msgs = Object.values(erro.errors).map(
          (e: any) => e.message,                                 // Extrai todas as mensagens de erro do Mongoose
        );
        throw new BadRequestException(msgs);                     // Devolve array limpo de mensagens ao cliente
      }

      // 3. Qualquer outro erro inesperado (ex.: banco caiu):
      // Registra o stack trace completo SÓ nos logs internos do servidor (nunca vaza para o cliente!)
      this.logger.error('Falha ao criar produto', erro?.stack);
      throw new InternalServerErrorException('Erro ao salvar');  // Devolve 500 seguro e genérico para quem chamou
    }
  }
}
