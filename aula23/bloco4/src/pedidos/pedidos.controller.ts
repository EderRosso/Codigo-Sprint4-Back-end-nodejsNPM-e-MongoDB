// Slide 11 (Questão 20) - src/pedidos/pedidos.controller.ts: POST /pedidos, GET /pedidos e PATCH /pedidos/:id/enviar
import { Body, Controller, Get, Param, Patch, Post, Res } from '@nestjs/common';
import type { Response } from 'express';
import { ZodValidationPipe } from '../pipes/zod-validation/zod-validation.pipe.js';
import { PedidosService } from './pedidos.service.js';
import { createPedidoSchema, type CreatePedidoDto } from './schemas/pedido-zod.schema.js';

@Controller('pedidos')
export class PedidosController {
  constructor(private readonly service: PedidosService) {}

  @Get()
  listar() {
    return this.service.listar();
  }

  @Post()
  async criar(
    @Body(new ZodValidationPipe(createPedidoSchema)) dados: CreatePedidoDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const novo = await this.service.criar(dados);
    res.setHeader('Location', `/pedidos/${novo._id}`);
    return novo;                                                 // 201 Created com status: 'pendente'
  }

  // Slide 11 (Questão 20): Só muda o status para 'enviado' se estiver 'pendente'!
  @Patch(':id/enviar')
  enviar(@Param('id') id: string) {
    return this.service.enviar(id);
  }
}
