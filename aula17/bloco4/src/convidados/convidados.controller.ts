// Checkpoint 1 (Bloco 4) - src/convidados/convidados.controller.ts: CRUD Completo + Zod + ParseIntPipe + Swagger
import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Param,
  Query,
  Body,
  HttpCode,
  UsePipes,
  ParseIntPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiQuery,
  ApiParam,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { ConvidadosService } from './convidados.service.js';
import { ZodValidationPipe } from '../pipes/zod-validation/zod-validation.pipe.js';
import {
  convidadoSchema,
  updateConvidadoSchema,
  type CreateConvidadoDto,
  type UpdateConvidadoDto,
} from './schemas/convidado.schema.js';
import { ConvidadoDoc, UpdateConvidadoDoc } from './docs/convidado.doc.js';

@ApiTags('convidados')
@Controller('convidados')
export class ConvidadosController {
  constructor(private readonly service: ConvidadosService) {}

  @Get()
  @ApiOperation({ summary: 'Lista todos os convidados (com filtro opcional ?nome=)' })
  @ApiQuery({ name: 'nome', required: false, description: 'Filtra convidados pelo nome' })
  @ApiResponse({ status: 200, description: 'Lista retornada com sucesso' })
  listar(@Query('nome') nome?: string) {
    return this.service.findAll(nome);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Busca um convidado pelo ID' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiResponse({ status: 200, description: 'Convidado encontrado' })
  @ApiResponse({ status: 400, description: 'ID inválido' })
  @ApiResponse({ status: 404, description: 'Convidado não encontrado' })
  buscar(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Cadastra um convidado' })
  @ApiBody({ type: ConvidadoDoc })
  @ApiResponse({ status: 201, description: 'Criado' })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 409, description: 'E-mail já cadastrado' })
  @UsePipes(new ZodValidationPipe(convidadoSchema))
  criar(@Body() dados: CreateConvidadoDto) {
    return this.service.create(dados);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Substitui todos os dados de um convidado' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiBody({ type: ConvidadoDoc })
  @ApiResponse({ status: 200, description: 'Substituído com sucesso' })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 404, description: 'Convidado não encontrado' })
  substituir(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(convidadoSchema)) dados: CreateConvidadoDto,
  ) {
    return this.service.replace(id, dados);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Atualiza parcialmente um convidado (ex.: só a idade)' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiBody({ type: UpdateConvidadoDoc })
  @ApiResponse({ status: 200, description: 'Atualizado com sucesso' })
  @ApiResponse({ status: 400, description: 'Dados inválidos' })
  @ApiResponse({ status: 404, description: 'Convidado não encontrado' })
  atualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(updateConvidadoSchema)) dados: UpdateConvidadoDto,
  ) {
    return this.service.update(id, dados);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Remove um convidado pelo ID' })
  @ApiParam({ name: 'id', example: 2 })
  @ApiResponse({ status: 204, description: 'Removido (sem conteúdo)' })
  @ApiResponse({ status: 404, description: 'Convidado não encontrado' })
  remover(@Param('id', ParseIntPipe) id: number) {
    this.service.remove(id);
  }
}
