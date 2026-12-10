// Bloco 3 - src/produtos/produtos.controller.ts: POST /produtos com Zod, 201 Created, Location e erros tratados
import { Body, Controller, Get, Post, Res } from '@nestjs/common';
import type { Response } from 'express';
import { ZodValidationPipe } from '../pipes/zod-validation/zod-validation.pipe.js';
import { ProdutosService } from './produtos.service.js';
import { produtoSchema, type CreateProdutoDto } from './schemas/produto-zod.schema.js';

@Controller('produtos')
export class ProdutosController {
  constructor(private readonly service: ProdutosService) {}

  @Get()
  listar() {
    return this.service.listar();
  }

  @Post()
  async criar(
    @Body(new ZodValidationPipe(produtoSchema)) dados: CreateProdutoDto, // Valida na entrada (400 se tipo/formato errado)
    @Res({ passthrough: true }) res: Response,                   // Mantém o fluxo normal do NestJS para usar 'return novo'
  ) {
    const novo = await this.service.criar(dados);                // Se repetir codigo -> 409; se violar Schema -> 400
    res.setHeader('Location', `/produtos/${novo._id}`);          // Endereço do recurso recém-criado
    return novo;                                                 // 201 Created
  }
}
