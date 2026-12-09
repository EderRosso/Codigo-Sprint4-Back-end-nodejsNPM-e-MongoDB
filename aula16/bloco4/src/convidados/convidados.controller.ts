// Slide 13 (Bloco 4) - GABARITO DESAFIO EXTRA: Convidados validados em POST, PUT e PATCH (.partial())
import {
  Controller,
  Get,
  Post,
  Put,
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

  // Slide 13 (Item 1): POST valida o Body inteiro com convidadoSchema
  @Post()
  @UsePipes(new ZodValidationPipe(convidadoSchema))
  criar(@Body() dados: CreateConvidadoDto) {
    return this.service.create(dados);
  }

  // Slide 13 (Item 1): PUT tem :id -> aplica ZodValidationPipe SÓ no @Body(...)!
  @Put(':id')
  substituir(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(convidadoSchema)) dados: CreateConvidadoDto,
  ) {
    return this.service.replace(id, dados);
  }

  // Slide 13 (Item 2): PATCH tem :id -> aplica convidadoSchema.partial() SÓ no @Body(...)!
  @Patch(':id')
  atualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(updateConvidadoSchema)) dados: UpdateConvidadoDto,
  ) {
    return this.service.update(id, dados);
  }
}
