// Slides 8 e 9 (Bloco 3) - src/usuarios/usuarios.service.ts: Dupla proteção — select: false no GET e remoção da senha no POST!
import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Usuario } from './schemas/usuario.schema.js';
import type { CreateUsuarioDto } from './schemas/usuario-zod.schema.js';

@Injectable()
export class UsuariosService {
  private readonly logger = new Logger(UsuariosService.name);

  constructor(
    @InjectModel(Usuario.name) private usuarioModel: Model<Usuario>,
  ) {}

  // Slide 9 (Proteção 1): Como o Schema tem select: false em 'senha', o find() já devolve os usuários SEM senha!
  listar() {
    return this.usuarioModel.find().select('-__v').exec();
  }

  // Slide 9 (Proteção 2): No POST, o documento retornado por create() ainda traz o hash em 'senha'.
  // Removemos 'senha' antes de responder para que NEM O HASH saia da API!
  async criar(dados: CreateUsuarioDto) {
    try {
      const salvo = await this.usuarioModel.create(dados);       // Dispara pre('save') -> hash -> grava -> post('save')!
      const { senha: _removida, __v: _v, ...semSenha } = salvo.toObject();
      return semSenha;                                           // Devolve { _id, nome, email, createdAt, updatedAt }
    } catch (erro: any) {
      if (erro?.code === 11000) throw new ConflictException('E-mail já cadastrado');
      if (erro?.name === 'ValidationError') {
        const msgs = Object.values(erro.errors).map((e: any) => e.message);
        throw new BadRequestException(msgs);
      }
      this.logger.error('Falha ao criar usuário', erro?.stack);
      throw new InternalServerErrorException('Erro ao salvar usuário');
    }
  }
}
