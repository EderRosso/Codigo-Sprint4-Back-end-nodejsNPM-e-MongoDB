// Slide 10 (Bloco 3) - src/convidados/convidados.controller.ts: Aplicando ZodValidationPipe no POST e no PATCH
import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  UsePipes,
  ParseIntPipe,
} from '@nestjs/common';
import { ConvidadosService } from './convidados.service.js';
import { ZodValidationPipe } from '../pipes/zod-validation/zod-validation.pipe.js';
import {
  convidadoSchema,
  updateConvidadoSchema,
  type CreateConvidadoDto,
  type UpdateConvidadoDto,
} from './schemas/convidado.schema.js';

@Controller('convidados')
export class ConvidadosController {
  constructor(private readonly service: ConvidadosService) {}

  @Get()
  listar() {
    return this.service.findAll();
  }

  @Get(':id')
  buscar(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  // Slide 10 (Topo): POST só tem @Body() -> podemos aplicar @UsePipes no método inteiro
  @Post()
  @UsePipes(new ZodValidationPipe(convidadoSchema))
  criar(@Body() dados: CreateConvidadoDto) {
    return this.service.create(dados);
  }

  // Slide 10 (Baixo): PATCH tem :id -> aplica ZodValidationPipe SÓ no @Body(...) usando .partial()!
  @Patch(':id')
  atualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(updateConvidadoSchema)) dados: UpdateConvidadoDto,
  ) {
    return this.service.update(id, dados);
  }
}
