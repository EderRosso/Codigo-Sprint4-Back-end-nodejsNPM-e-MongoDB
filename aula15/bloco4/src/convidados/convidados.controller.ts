// Slide 13 (Bloco 4) - src/convidados/convidados.controller.ts: Rotas revisadas com ParseIntPipe e HttpErrorFilter
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  HttpCode,
  ParseIntPipe,
} from '@nestjs/common';                                           // Importa decorators e ParseIntPipe (garante 400 em IDs inválidos)
import { ConvidadosService } from './convidados.service.js';     // Importa ConvidadosService
import { CreateConvidadoDto } from './dto/create-convidado.dto.js';
import { UpdateConvidadoDto } from './dto/update-convidado.dto.js';

@Controller('convidados')                                        // Define o prefixo '/convidados'
export class ConvidadosController {                              // Exporta ConvidadosController
  constructor(private readonly service: ConvidadosService) {}    // Injeta ConvidadosService

  @Get()                                                         // GET /convidados
  listar() {
    return this.service.findAll();
  }

  @Get(':id')                                                    // GET /convidados/:id (400 via ParseIntPipe, 404 via Service)
  buscar(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()                                                        // POST /convidados (400 se faltar campo, 409 se e-mail repetir!)
  criar(@Body() dados: CreateConvidadoDto) {
    return this.service.create(dados);
  }

  @Patch(':id')                                                  // PATCH /convidados/:id (400, 404 ou 409)
  atualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dados: UpdateConvidadoDto,
  ) {
    return this.service.update(id, dados);
  }

  @Delete(':id')                                                 // DELETE /convidados/:id (204 + log via Logger no Service!)
  @HttpCode(204)
  remover(@Param('id', ParseIntPipe) id: number) {
    this.service.remove(id);
  }
}                                                                // Fecha ConvidadosController
