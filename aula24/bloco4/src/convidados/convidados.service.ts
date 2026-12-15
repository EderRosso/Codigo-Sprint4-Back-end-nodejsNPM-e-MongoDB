// Slide 12 (Desafio Extra - Item 3) - src/convidados/convidados.service.ts: Soft delete de convidados no MongoDB (como na Aula 09!)
import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { Convidado } from './schemas/convidado.schema.js';
import type { CreateConvidadoDto } from './schemas/convidado-zod.schema.js';

@Injectable()
export class ConvidadosService {
  private readonly logger = new Logger(ConvidadosService.name);

  constructor(
    @InjectModel(Convidado.name) private convidadoModel: Model<Convidado>,
  ) {}

  // Lista somente convidados ativos (quem foi excluído por soft delete não aparece!)
  listar() {
    return this.convidadoModel.find({ ativo: true }).select('-__v').exec();
  }

  // Lista somente convidados arquivados na lixeira
  lixeira() {
    return this.convidadoModel.find({ ativo: false }).select('-__v').exec();
  }

  async criar(dados: CreateConvidadoDto) {
    try {
      return await this.convidadoModel.create(dados);
    } catch (erro: any) {
      if (erro?.code === 11000) throw new ConflictException('E-mail já cadastrado');
      this.logger.error('Falha ao criar convidado', erro?.stack);
      throw new InternalServerErrorException('Erro ao salvar convidado');
    }
  }

  // Slide 12 (Item 3): DELETE /convidados/:id faz SOFT DELETE (ativo: false + excluidoEm) em vez de apagar do banco!
  async remover(id: string) {
    if (!isValidObjectId(id)) throw new BadRequestException('ID inválido');
    const convidado = await this.convidadoModel
      .findByIdAndUpdate(
        id,
        { $set: { ativo: false, excluidoEm: new Date() } },
        { new: true },
      )
      .exec();

    if (!convidado) {
      throw new NotFoundException('Convidado não encontrado');
    }
  }

  // Restaura o convidado da lixeira removendo excluidoEm com $unset
  async restaurar(id: string) {
    if (!isValidObjectId(id)) throw new BadRequestException('ID inválido');
    const convidado = await this.convidadoModel
      .findByIdAndUpdate(
        id,
        { $set: { ativo: true }, $unset: { excluidoEm: 1 } },
        { new: true },
      )
      .select('-__v')
      .exec();

    if (!convidado) {
      throw new NotFoundException('Convidado não encontrado');
    }
    return convidado;
  }
}
