// Slides 6, 7 e 8 (Bloco 2) - src/convidados/convidados.controller.ts: Rotas documentadas com @ApiTags, @ApiOperation, @ApiBody e @ApiBearerAuth
import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  HttpCode,
  ParseIntPipe,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBody,
  ApiBearerAuth,
} from '@nestjs/swagger';                                        // Importa os decorators do Swagger
import { ConvidadosService } from './convidados.service.js';
import { ConvidadoDoc } from './docs/convidado.doc.js';

@ApiTags('convidados')                                           // Slide 6: Agrupa no /docs sob a tag 'convidados'
@Controller('convidados')
export class ConvidadosController {
  constructor(private readonly service: ConvidadosService) {}

  @Get()
  @ApiOperation({ summary: 'Lista todos os convidados' })
  @ApiResponse({ status: 200, description: 'Lista retornada com sucesso' })
  listar() {
    return this.service.findAll();
  }

  @Post()
  @ApiOperation({ summary: 'Cadastra um convidado' })            // Slide 6
  @ApiBody({ type: ConvidadoDoc })                               // Slide 7: Indica a classe de documentação para o Try it out!
  @ApiResponse({ status: 201, description: 'Criado' })           // Slide 6
  @ApiResponse({ status: 400, description: 'Dados inválidos' })  // Slide 6
  criar(@Body() dados: ConvidadoDoc) {
    return this.service.create(dados);
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiBearerAuth()                                               // Slide 8: Exibe o cadeado 🔒 nesta rota na página /docs!
  @ApiOperation({ summary: 'Remove um convidado pelo ID' })
  @ApiResponse({ status: 204, description: 'Removido com sucesso' })
  @ApiResponse({ status: 404, description: 'Convidado não encontrado' })
  remover(@Param('id', ParseIntPipe) id: number) {
    this.service.remove(id);
  }
}
