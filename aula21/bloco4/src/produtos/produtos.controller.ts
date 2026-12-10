// Slides 11 e 12 (Bloco 4) - src/produtos/produtos.controller.ts: POST /produtos (201 + Location) e POST /produtos/lote
import { Body, Controller, Get, Post, Res } from '@nestjs/common';
import type { Response } from 'express';
import { ZodValidationPipe } from '../pipes/zod-validation/zod-validation.pipe.js';
import { ProdutosService } from './produtos.service.js';
import {
  loteProdutosSchema,
  produtoSchema,
  type CreateProdutoDto,
} from './schemas/produto-zod.schema.js';

@Controller('produtos')
export class ProdutosController {
  constructor(private readonly service: ProdutosService) {}

  // GET /produtos -> Lista todos os produtos cadastrados no banco
  @Get()
  listar() {
    return this.service.listar();
  }

  // Slide 11 (Passo 4): POST /produtos com Zod, 201 Created e Header Location
  @Post()
  async criar(
    @Body(new ZodValidationPipe(produtoSchema)) dados: CreateProdutoDto, // Valida o body com Zod (barra com 400 se inválido)
    @Res({ passthrough: true }) res: Response,                   // Permite adicionar o header Location mantendo o return do NestJS
  ) {
    const novo = await this.service.criar(dados);                // Salva no MongoDB (trata 11000 -> 409 e ValidationError -> 400)
    res.setHeader('Location', `/produtos/${novo._id}`);          // Indica a URL onde o novo produto mora
    return novo;                                                 // Status 201 Created + documento com _id e createdAt
  }

  // Slide 12 (Desafio Extra - Itens 1 e 2): POST /produtos/lote recebe um array e salva com insertMany()
  @Post('lote')
  async criarVarios(
    @Body(new ZodValidationPipe(loteProdutosSchema)) lista: CreateProdutoDto[], // Valida que o body é um array não-vazio de produtos
  ) {
    return this.service.criarVarios(lista);                      // Retorna 201 Created com { criados: N }
  }
}
