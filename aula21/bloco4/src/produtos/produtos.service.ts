// Slides 11 e 12 (Bloco 4) - src/produtos/produtos.service.ts: create() com erros tratados + insertMany() (Desafio Extra)
import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Produto } from './schemas/produto.schema.js';
import type { CreateProdutoDto } from './schemas/produto-zod.schema.js';

@Injectable()
export class ProdutosService {
  private readonly logger = new Logger(ProdutosService.name);    // Logger oficial do NestJS

  constructor(
    @InjectModel(Produto.name) private produtoModel: Model<Produto>,
  ) {}

  // GET /produtos -> Lista todos os documentos da coleção 'produtos'
  async listar() {
    return this.produtoModel.find().exec();
  }

  // Slide 11 (Passos 2 e 3): criar() com create(), try/catch, Logger, 11000 -> 409 e ValidationError -> 400
  async criar(dados: CreateProdutoDto) {
    try {
      return await this.produtoModel.create(dados);              // Grava 1 produto no MongoDB e espera o _id + createdAt
    } catch (erro: any) {
      if (erro?.code === 11000) {                                // Duplicidade de campo unique (codigo repetido)
        throw new ConflictException('Código já cadastrado');     // 409 Conflict
      }
      if (erro?.name === 'ValidationError') {                    // Regras do Schema Mongoose (min, enum, required)
        const msgs = Object.values(erro.errors).map((e: any) => e.message);
        throw new BadRequestException(msgs);                     // 400 Bad Request
      }
      this.logger.error('Falha ao criar produto', erro?.stack);  // Registra detalhes internos no console do servidor
      throw new InternalServerErrorException('Erro ao salvar');  // 500 seguro para o cliente
    }
  }

  // Slide 12 (Desafio Extra - Itens 1 e 2): Cadastro em lote com insertMany()!
  // A opção { ordered: false } faz o MongoDB continuar inserindo os itens válidos mesmo se algum item da lista falhar (ex.: código duplicado)!
  async criarVarios(lista: CreateProdutoDto[]) {
    try {
      const criados = await this.produtoModel.insertMany(lista, {
        ordered: false,                                          // Não interrompe o lote inteiro se 1 item for duplicado
      });
      return { criados: criados.length };                        // Devolve exatamente quantos documentos foram salvos
    } catch (erro: any) {
      // Se ordered: false salvou parte da lista e falhou em duplicados, erro.insertedDocs traz os que entraram!
      if (erro?.code === 11000) {
        const inseridos = Array.isArray(erro.insertedDocs) ? erro.insertedDocs.length : 0;
        if (inseridos > 0) {
          return {
            criados: inseridos,
            aviso: 'Alguns itens foram ignorados porque já possuíam código cadastrado',
          };
        }
        throw new ConflictException('Todos os códigos informados já estão cadastrados');
      }
      if (erro?.name === 'ValidationError') {
        const msgs = Object.values(erro.errors).map((e: any) => e.message);
        throw new BadRequestException(msgs);
      }
      this.logger.error('Falha ao criar produtos em lote', erro?.stack);
      throw new InternalServerErrorException('Erro ao salvar lote de produtos');
    }
  }
}
