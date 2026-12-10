// Slide 12 (Desafio Extra - Item 3) - src/convidados/convidados.service.ts: Convidados persistidos no MongoDB com create()
import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Convidado } from './schemas/convidado.schema.js';
import type { CreateConvidadoDto } from './schemas/convidado-zod.schema.js';

@Injectable()
export class ConvidadosService {
  private readonly logger = new Logger(ConvidadosService.name);

  constructor(
    @InjectModel(Convidado.name) private convidadoModel: Model<Convidado>,
  ) {}

  // GET /convidados -> Lista todos os convidados cadastrados na coleção 'convidados'
  async listar() {
    return this.convidadoModel.find().exec();
  }

  // POST /convidados -> Grava no MongoDB com create() + tratamento de duplicidade (email unique) e ValidationError
  async criar(dados: CreateConvidadoDto) {
    try {
      return await this.convidadoModel.create(dados);
    } catch (erro: any) {
      if (erro?.code === 11000) {
        throw new ConflictException('E-mail já cadastrado para outro convidado');
      }
      if (erro?.name === 'ValidationError') {
        const msgs = Object.values(erro.errors).map((e: any) => e.message);
        throw new BadRequestException(msgs);
      }
      this.logger.error('Falha ao criar convidado', erro?.stack);
      throw new InternalServerErrorException('Erro ao salvar convidado');
    }
  }
}
