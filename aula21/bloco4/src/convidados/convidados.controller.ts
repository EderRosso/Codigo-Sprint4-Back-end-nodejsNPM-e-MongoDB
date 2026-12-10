// Slide 12 (Desafio Extra - Item 3) - src/convidados/convidados.controller.ts: POST /convidados com Zod, 201 e Location
import { Body, Controller, Get, Post, Res } from '@nestjs/common';
import type { Response } from 'express';
import { ZodValidationPipe } from '../pipes/zod-validation/zod-validation.pipe.js';
import { ConvidadosService } from './convidados.service.js';
import { convidadoSchema, type CreateConvidadoDto } from './schemas/convidado-zod.schema.js';

@Controller('convidados')
export class ConvidadosController {
  constructor(private readonly service: ConvidadosService) {}

  // GET /convidados -> Lista os convidados salvos no MongoDB
  @Get()
  listar() {
    return this.service.listar();
  }

  // POST /convidados -> Valida com Zod, salva no MongoDB, devolve 201 Created + Location
  @Post()
  async criar(
    @Body(new ZodValidationPipe(convidadoSchema)) dados: CreateConvidadoDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const novo = await this.service.criar(dados);
    res.setHeader('Location', `/convidados/${novo._id}`);
    return novo;                                                 // 201 Created
  }
}
