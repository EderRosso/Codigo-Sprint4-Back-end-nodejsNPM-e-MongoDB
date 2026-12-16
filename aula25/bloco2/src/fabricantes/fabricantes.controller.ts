// Bloco 2 - src/fabricantes/fabricantes.controller.ts: GET /fabricantes e POST /fabricantes
import { Body, Controller, Get, Post, Res } from '@nestjs/common';
import type { Response } from 'express';
import { ZodValidationPipe } from '../pipes/zod-validation/zod-validation.pipe.js';
import { FabricantesService } from './fabricantes.service.js';
import { fabricanteSchema, type CreateFabricanteDto } from './schemas/fabricante-zod.schema.js';

@Controller('fabricantes')
export class FabricantesController {
  constructor(private readonly service: FabricantesService) {}

  @Get()
  listar() {
    return this.service.listar();
  }

  @Post()
  async criar(
    @Body(new ZodValidationPipe(fabricanteSchema)) dados: CreateFabricanteDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const novo = await this.service.criar(dados);
    res.setHeader('Location', `/fabricantes/${novo._id}`);
    return novo;                                                 // 201 Created com _id (o "RG" da fabricante!)
  }
}
