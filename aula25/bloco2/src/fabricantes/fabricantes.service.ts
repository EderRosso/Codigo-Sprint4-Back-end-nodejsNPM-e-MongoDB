// Bloco 2 - src/fabricantes/fabricantes.service.ts: Lista e cadastra fabricantes no MongoDB
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Fabricante } from './schemas/fabricante.schema.js';
import type { CreateFabricanteDto } from './schemas/fabricante-zod.schema.js';

@Injectable()
export class FabricantesService {
  constructor(
    @InjectModel(Fabricante.name) private fabricanteModel: Model<Fabricante>,
  ) {}

  listar() {
    return this.fabricanteModel.find().select('-__v').exec();
  }

  criar(dados: CreateFabricanteDto) {
    return this.fabricanteModel.create(dados);
  }
}
