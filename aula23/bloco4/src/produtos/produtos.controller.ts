// Slides 10 e 11 (Bloco 4) - src/produtos/produtos.controller.ts: PATCH :id, PATCH :id/estoque, PATCH :id/baixa e PUT :id
import { Body, Controller, Get, Param, Patch, Post, Put, Res } from '@nestjs/common';
import type { Response } from 'express';
import { ZodValidationPipe } from '../pipes/zod-validation/zod-validation.pipe.js';
import { ProdutosService } from './produtos.service.js';
import {
  baixaEstoqueSchema,
  movimentarEstoqueSchema,
  produtoSchema,
  updateProdutoSchema,
  type BaixaEstoqueDto,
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

  // Slide 10 (Passos 1 e 2): PATCH /produtos/:id com $set e updateProdutoSchema (.partial().omit({ codigo: true }))
  @Patch(':id')
  atualizar(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(updateProdutoSchema)) dados: UpdateProdutoDto,
  ) {
    return this.service.atualizar(id, dados);
  }

  // Slide 10 (Passos 3 e 4): PATCH /produtos/:id/estoque com $inc e alerta Logger abaixo de 5
  @Patch(':id/estoque')
  movimentarEstoque(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(movimentarEstoqueSchema)) body: MovimentarEstoqueDto,
  ) {
    return this.service.movimentarEstoque(id, body.quantidade);
  }

  // Slide 11 (Desafio Extra - Itens 1 e 2): PATCH /produtos/:id/baixa -> Só desconta se estoque >= quantidade!
  @Patch(':id/baixa')
  darBaixaEstoque(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(baixaEstoqueSchema)) body: BaixaEstoqueDto,
  ) {
    return this.service.darBaixaEstoque(id, body.quantidade);
  }

  // Slide 8: PUT /produtos/:id -> Substituição completa do documento
  @Put(':id')
  substituir(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(produtoSchema)) dados: CreateProdutoDto,
  ) {
    return this.service.substituir(id, dados);
  }
}
