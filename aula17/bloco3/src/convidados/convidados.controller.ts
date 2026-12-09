// Slide 10 (Bloco 3) - src/convidados/convidados.controller.ts: Rotas de /convidados prontas para Try it out no /docs
import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  ParseIntPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiParam,
} from '@nestjs/swagger';
import { ConvidadosService } from './convidados.service.js';
import { ConvidadoDoc } from './docs/convidado.doc.js';

@ApiTags('convidados')                                           // Agrupa na tag 'convidados' em /docs
@Controller('convidados')
export class ConvidadosController {
  constructor(private readonly service: ConvidadosService) {}

  @Get()
  @ApiOperation({ summary: 'Lista todos os convidados' })
  @ApiResponse({ status: 200, description: 'Lista retornada com sucesso' })
  listar() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Busca um convidado pelo ID' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiResponse({ status: 200, description: 'Convidado encontrado' })
  @ApiResponse({ status: 404, description: 'Convidado não encontrado' })
  buscar(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Cadastra um convidado' })
  @ApiBody({ type: ConvidadoDoc })                               // Passo 4 e 5: Habilita o Try it out com JSON pronto!
  @ApiResponse({ status: 201, description: 'Criado' })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  criar(@Body() dados: ConvidadoDoc) {
    return this.service.create(dados);
  }
}
