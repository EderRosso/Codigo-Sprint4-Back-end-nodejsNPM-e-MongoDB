// Slides 11 e 12 (Bloco 4) - src/fabricantes/fabricantes.controller.ts: GET, POST, GET :id/produtos e DELETE :id (409/204)
import { Body, Controller, Delete, Get, HttpCode, Param, Post, Res } from '@nestjs/common';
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

  // Slide 12 (Desafio Extra - Item 1): O caminho de volta -> todos os produtos de uma fabricante!
  @Get(':id/produtos')
  produtosDe(@Param('id') id: string) {
    return this.service.produtosDe(id);
  }

  @Get(':id')
  buscar(@Param('id') id: string) {
    return this.service.buscar(id);
  }

  @Post()
  async criar(
    @Body(new ZodValidationPipe(fabricanteSchema)) dados: CreateFabricanteDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const novo = await this.service.criar(dados);
    res.setHeader('Location', `/fabricantes/${novo._id}`);
    return novo;
  }

  // Slide 12 (Desafio Extra - Item 3): 409 se a fabricante tiver produtos; 204 No Content se puder excluir!
  @Delete(':id')
  @HttpCode(204)
  remover(@Param('id') id: string) {
    return this.service.remover(id);
  }
}
