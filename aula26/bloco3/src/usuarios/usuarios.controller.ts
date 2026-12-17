// Bloco 3 - src/usuarios/usuarios.controller.ts: GET /usuarios e POST /usuarios sem expor senha nem hash!
import { Body, Controller, Get, Post, Res } from '@nestjs/common';
import type { Response } from 'express';
import { ZodValidationPipe } from '../pipes/zod-validation/zod-validation.pipe.js';
import { createUsuarioSchema, type CreateUsuarioDto } from './schemas/usuario-zod.schema.js';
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
    return novo;                                                 // 201 Created — SEM campo senha!
  }
}
