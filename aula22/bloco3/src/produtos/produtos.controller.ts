// Slides 8, 9 e 10 (Bloco 3) - src/produtos/produtos.controller.ts: Catálogo paginado + resumo com select
import { Body, Controller, Get, Param, Post, Query, Res } from '@nestjs/common';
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

  // GET /produtos?pagina=1&limite=5&categoria=EPI&busca=luva&precoMax=50
  @Get()
  listar(@Query() q: Record<string, string>) {
    return this.service.listar(q);
  }

  // Slide 9: GET /produtos/resumo -> Demonstra .select('nome preco categoria') trazendo só os campos essenciais!
  @Get('resumo')
  listarResumo(@Query() q: Record<string, string>) {
    return this.service.listarResumo(q);
  }

  // ⚠️ Rotas fixas ('resumo', 'codigo/:codigo') SEMPRE antes de ':id'!
  @Get('codigo/:codigo')
  buscarPorCodigo(@Param('codigo') codigo: string) {
    return this.service.buscarPorCodigo(codigo);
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

  @Post('lote')
  criarVarios(
    @Body(new ZodValidationPipe(loteProdutosSchema)) lista: CreateProdutoDto[],
  ) {
    return this.service.criarVarios(lista);
  }
}
