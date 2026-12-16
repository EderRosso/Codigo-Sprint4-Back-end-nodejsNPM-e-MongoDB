// Bloco 2 - src/produtos/produtos.controller.ts: GET, POST e PATCH /produtos (ligando produtos a fabricantes)
import { Body, Controller, Get, Param, Patch, Post, Res } from '@nestjs/common';
import type { Response } from 'express';
import { ZodValidationPipe } from '../pipes/zod-validation/zod-validation.pipe.js';
import { ProdutosService } from './produtos.service.js';
import {
  produtoSchema,
  updateProdutoSchema,
  type CreateProdutoDto,
  type UpdateProdutoDto,
} from './schemas/produto-zod.schema.js';

@Controller('produtos')
export class ProdutosController {
  constructor(private readonly service: ProdutosService) {}

  @Get()
  listar() {
    return this.service.listar();
  }

  @Post()
  async criar(
    @Body(new ZodValidationPipe(produtoSchema)) dados: CreateProdutoDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const novo = await this.service.criar(dados);
    res.setHeader('Location', `/produtos/${novo._id}`);
    return novo;
  }

  @Patch(':id')
  atualizar(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(updateProdutoSchema)) dados: UpdateProdutoDto,
  ) {
    return this.service.atualizar(id, dados);
  }
}
