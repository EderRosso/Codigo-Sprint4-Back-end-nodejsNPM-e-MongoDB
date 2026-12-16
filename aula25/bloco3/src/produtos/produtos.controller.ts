// Slide 7 (Bloco 3) - src/produtos/produtos.controller.ts: Rotas demonstrando populate seletivo, completo e sem populate!
import { Body, Controller, Get, Param, Patch, Post, Query, Res } from '@nestjs/common';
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

  // GET /produtos -> População seletiva: populate('fabricante', 'nome')
  @Get()
  listar(@Query() q: Record<string, string>) {
    return this.service.listar(q);
  }

  // Rotas didáticas fixas SEMPRE acima de ':id'!
  @Get('sem-populate')
  listarSemPopulate() {
    return this.service.listarSemPopulate();
  }

  @Get('completo')
  listarComPopulateCompleto() {
    return this.service.listarComPopulateCompleto();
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

  @Patch(':id')
  atualizar(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(updateProdutoSchema)) dados: UpdateProdutoDto,
  ) {
    return this.service.atualizar(id, dados);
  }
}
