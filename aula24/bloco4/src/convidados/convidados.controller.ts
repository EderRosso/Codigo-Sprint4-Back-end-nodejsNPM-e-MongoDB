// Slide 12 (Desafio Extra - Item 3) - src/convidados/convidados.controller.ts: Soft delete no DELETE /convidados/:id + lixeira + restaurar
import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Res } from '@nestjs/common';
import type { Response } from 'express';
import { ZodValidationPipe } from '../pipes/zod-validation/zod-validation.pipe.js';
import { ConvidadosService } from './convidados.service.js';
import { convidadoSchema, type CreateConvidadoDto } from './schemas/convidado-zod.schema.js';

@Controller('convidados')
export class ConvidadosController {
  constructor(private readonly service: ConvidadosService) {}

  @Get()
  listar() {
    return this.service.listar();
  }

  // Sempre antes de qualquer rota com :id!
  @Get('lixeira')
  lixeira() {
    return this.service.lixeira();
  }

  @Post()
  async criar(
    @Body(new ZodValidationPipe(convidadoSchema)) dados: CreateConvidadoDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const novo = await this.service.criar(dados);
    res.setHeader('Location', `/convidados/${novo._id}`);
    return novo;
  }

  // DELETE /convidados/:id -> Soft delete no banco + 204 No Content!
  @Delete(':id')
  @HttpCode(204)
  remover(@Param('id') id: string) {
    return this.service.remover(id);
  }

  @Patch(':id/restaurar')
  restaurar(@Param('id') id: string) {
    return this.service.restaurar(id);
  }
}
