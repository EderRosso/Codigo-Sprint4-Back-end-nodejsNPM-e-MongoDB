// Slide 12 e 13 (Bloco 4) - src/convidados/convidados.controller.ts: GET livre e escrita protegida pelo ApiKeyMiddleware
import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Param,
  Body,
  HttpCode,
  ParseIntPipe,
} from '@nestjs/common';                                         // Importa decorators de rotas e ParseIntPipe
import { ConvidadosService } from './convidados.service.js';     // Importa ConvidadosService
import { CreateConvidadoDto } from './dto/create-convidado.dto.js';
import { UpdateConvidadoDto } from './dto/update-convidado.dto.js';

@Controller('convidados')                                        // Define o prefixo '/convidados'
export class ConvidadosController {                              // Exporta ConvidadosController
  constructor(private readonly service: ConvidadosService) {}    // Injeta o ConvidadosService

  @Get()                                                         // GET /convidados -> Livre (não exige x-api-key!)
  listar() {
    return this.service.findAll();
  }

  @Get(':id')                                                    // GET /convidados/:id -> Livre (não exige x-api-key!)
  buscar(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()                                                        // POST /convidados -> Protegido pelo ApiKeyMiddleware
  criar(@Body() dados: CreateConvidadoDto) {
    return this.service.create(dados);
  }

  @Put(':id')                                                    // PUT /convidados/:id -> Protegido pelo ApiKeyMiddleware
  substituir(
    @Param('id', ParseIntPipe) id: number,
    @Body() dados: CreateConvidadoDto,
  ) {
    return this.service.replace(id, dados);
  }

  @Patch(':id')                                                  // PATCH /convidados/:id -> Protegido pelo ApiKeyMiddleware
  atualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dados: UpdateConvidadoDto,
  ) {
    return this.service.update(id, dados);
  }

  @Delete(':id')                                                 // DELETE /convidados/:id -> Protegido pelo ApiKeyMiddleware
  @HttpCode(204)
  remover(@Param('id', ParseIntPipe) id: number) {
    this.service.remove(id);
  }
}                                                                // Fecha ConvidadosController
