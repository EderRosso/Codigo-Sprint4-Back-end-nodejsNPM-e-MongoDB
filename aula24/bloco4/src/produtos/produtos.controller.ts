// Slides 11 e 12 (Bloco 4) - src/produtos/produtos.controller.ts: DELETE :id (204), PATCH arquivar/restaurar e rotas /lixeira!
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Query,
  Res,
} from '@nestjs/common';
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

  // ⚠️ Slide 12 (Atenção obrigatória!): @Get('lixeira') SEMPRE ANTES de @Get(':id')!
  // Se vier depois, o NestJS acha que "lixeira" é um ':id' e devolve erro 400!
  @Get('lixeira')
  lixeira() {
    return this.service.lixeira();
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

  // ⚠️ Slide 12 (Desafio Extra - Item 2): @Delete('lixeira') SEMPRE ANTES de @Delete(':id')!
  // Padrão = 30 dias; opcionalmente aceita ?dias=0 para testar ao vivo em sala!
  @Delete('lixeira')
  esvaziarLixeira(@Query('dias') dias?: string) {
    const prazo = dias !== undefined && !Number.isNaN(Number(dias)) ? Number(dias) : 30;
    return this.service.esvaziarLixeira(prazo);
  }

  // Slide 11 (Passos 1, 2 e 3): Hard delete -> 204 No Content (ou 404 / 403 / 400 / 409)
  @Delete(':id')
  @HttpCode(204)
  remover(@Param('id') id: string) {
    return this.service.remover(id);
  }

  // Slide 11 (Passo 4): Soft delete (arquivar) -> 200 OK com ativo: false e excluidoEm
  @Patch(':id/arquivar')
  arquivar(@Param('id') id: string) {
    return this.service.arquivar(id);
  }

  // Slide 11 (Passo 4): Restaurar da lixeira -> 200 OK com ativo: true (sem excluidoEm)
  @Patch(':id/restaurar')
  restaurar(@Param('id') id: string) {
    return this.service.restaurar(id);
  }
}
