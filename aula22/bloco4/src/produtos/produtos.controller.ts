// Slides 12 e 13 (Bloco 4) - src/produtos/produtos.controller.ts: Catálogo paginado, busca por _id/código e cadastro em lote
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

  // Slides 12 e 13:
  // GET /produtos?categoria=EPI&busca=luva&precoMax=50&pagina=2&limite=5&ordem=-preco&campos=nome,preco
  @Get()
  listar(@Query() q: Record<string, string>) {
    return this.service.listar(q);
  }

  // ⚠️ Rota fixa SEMPRE acima de ':id'!
  @Get('codigo/:codigo')
  buscarPorCodigo(@Param('codigo') codigo: string) {
    return this.service.buscarPorCodigo(codigo);
  }

  // Slide 12 (Passo 5): GET /produtos/:id -> findById + 404 (ou 400 se ID inválido)
  @Get(':id')
  buscar(@Param('id') id: string) {
    return this.service.buscar(id);
  }

  // Cadastro unitário e em lote (para popular os 10 produtos pelo Thunder Client se preferir)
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
