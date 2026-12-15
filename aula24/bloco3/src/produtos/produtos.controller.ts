// Slides 7 e 9 (Bloco 3) - src/produtos/produtos.controller.ts: DELETE :id (hard), PATCH :id/arquivar e PATCH :id/restaurar
import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Res } from '@nestjs/common';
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

  // Hard delete: 204 No Content (ou 404 / 403 / 400 / 409 se usado em pedido!)
  @Delete(':id')
  @HttpCode(204)
  remover(@Param('id') id: string) {
    return this.service.remover(id);
  }

  // Slide 7 (Soft delete): marca ativo: false + excluidoEm e responde 200 com o documento arquivado
  @Patch(':id/arquivar')
  arquivar(@Param('id') id: string) {
    return this.service.arquivar(id);
  }

  // Slide 7 (Restauração): marca ativo: true + $unset em excluidoEm e devolve o produto à vitrine!
  @Patch(':id/restaurar')
  restaurar(@Param('id') id: string) {
    return this.service.restaurar(id);
  }
}
