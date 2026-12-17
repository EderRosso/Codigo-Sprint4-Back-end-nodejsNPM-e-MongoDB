// Slides 11 e 12 (Bloco 4) - src/usuarios/usuarios.controller.ts: GET, POST, POST /conferir (200) e PATCH /:id
import { Body, Controller, Get, HttpCode, Param, Patch, Post, Res } from '@nestjs/common';
import type { Response } from 'express';
import { ZodValidationPipe } from '../pipes/zod-validation/zod-validation.pipe.js';
import {
  atualizarNomeSchema,
  conferirSenhaSchema,
  createUsuarioSchema,
  type AtualizarNomeDto,
  type ConferirSenhaDto,
  type CreateUsuarioDto,
} from './schemas/usuario-zod.schema.js';
import { UsuariosService } from './usuarios.service.js';

@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly service: UsuariosService) {}

  @Get()
  listar() {
    return this.service.listar();
  }

  @Post()
  async criar(
    @Body(new ZodValidationPipe(createUsuarioSchema)) dados: CreateUsuarioDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const novo = await this.service.criar(dados);
    res.setHeader('Location', `/usuarios/${novo._id}`);
    return novo;                                                 // 201 Created — sem campo senha!
  }

  // Slide 12 (Desafio Extra - Item 1): POST /usuarios/conferir -> testa e-mail + senha com bcrypt.compare()!
  @Post('conferir')
  @HttpCode(200)                                                 // Como não está criando recurso, devolve 200 OK!
  conferir(
    @Body(new ZodValidationPipe(conferirSenhaSchema)) dados: ConferirSenhaDto,
  ) {
    return this.service.conferir(dados.email, dados.senha);
  }

  // Slide 12 (Desafio Extra - Item 3): PATCH /usuarios/:id -> troca o nome com .save() para testar isModified('senha')!
  @Patch(':id')
  atualizarNome(
    @Param('id') id: string,
    @Body(new ZodValidationPipe(atualizarNomeSchema)) dados: AtualizarNomeDto,
  ) {
    return this.service.atualizarNome(id, dados.nome);
  }
}
