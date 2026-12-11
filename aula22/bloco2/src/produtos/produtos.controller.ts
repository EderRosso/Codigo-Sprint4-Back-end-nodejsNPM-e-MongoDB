// Slides 5 e 6 (Bloco 2) - src/produtos/produtos.controller.ts: Rotas de leitura (GET /, GET /codigo/:codigo, GET /:id)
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

  // Slide 6: GET /produtos?categoria=EPI&busca=luva&precoMax=50
  // @Query() captura todos os parâmetros depois do '?' da URL como objeto de strings!
  @Get()
  listar(@Query() q: Record<string, string>) {
    return this.service.listar(q);
  }

  // Slide 5: GET /produtos/codigo/EPI-001 -> Busca por campo único via findOne()
  // ⚠️ REGRA DE OURO: Rotas fixas ('codigo/:codigo') SEMPRE vêm ANTES de ':id'!
  @Get('codigo/:codigo')
  buscarPorCodigo(@Param('codigo') codigo: string) {
    return this.service.buscarPorCodigo(codigo);
  }

  // Slide 5: GET /produtos/65f... -> Busca 1 documento pelo _id via findById() (ou devolve 404)
  @Get(':id')
  buscar(@Param('id') id: string) {
    return this.service.buscar(id);
  }

  // Rotas de cadastro da Aula 21 mantidas para facilitar popular o banco nos testes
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
