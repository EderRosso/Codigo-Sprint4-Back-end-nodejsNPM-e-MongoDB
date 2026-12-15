// Slides 7 e 8 (Bloco 3) - src/produtos/produtos.controller.ts: PATCH :id, PATCH :id/estoque ($inc) e PUT :id (substituição)
import { Body, Controller, Get, Param, Patch, Post, Put, Res } from '@nestjs/common';
import type { Response } from 'express';
import { ZodValidationPipe } from '../pipes/zod-validation/zod-validation.pipe.js';
import { ProdutosService } from './produtos.service.js';
import {
  movimentarEstoqueSchema,
  produtoSchema,
  updateProdutoSchema,
  type CreateProdutoDto,
  type MovimentarEstoqueDto,
  type UpdateProdutoDto,
} from './schemas/produto-zod.schema.js';

@Controller('produtos')
export class ProdutosController {
  constructor(private readonly service: ProdutosService) {}

  @Get()
  listar() {
    return this.service.listar();
  }

  @Get(':id')
  buscar(@Param('id') id: string) {
    return this.service.buscar(id);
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

  // Slide 6 e 8: PATCH /produtos/:id -> Atualização parcial com $set (o dia a dia das telas de edição!)
  @Patch(':id')
  atualizar(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(updateProdutoSchema)) dados: UpdateProdutoDto,
  ) {
    return this.service.atualizar(id, dados);
  }

  // Slide 7: PATCH /produtos/:id/estoque -> body { "quantidade": -1 } (ou positivo para entrada) com $inc!
  @Patch(':id/estoque')
  movimentarEstoque(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(movimentarEstoqueSchema)) body: MovimentarEstoqueDto,
  ) {
    return this.service.movimentarEstoque(id, body.quantidade);
  }

  // Slide 8: PUT /produtos/:id -> Substituição completa com produtoSchema (uso mais raro: sincronização/importação)
  @Put(':id')
  substituir(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(produtoSchema)) dados: CreateProdutoDto,
  ) {
    return this.service.substituir(id, dados);
  }
}
