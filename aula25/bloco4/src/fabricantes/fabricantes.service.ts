// Slides 11 e 12 (Bloco 4) - src/fabricantes/fabricantes.service.ts: CRUD de fabricantes + "O Caminho de Volta"!
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { Produto } from '../produtos/schemas/produto.schema.js';
import { Fabricante } from './schemas/fabricante.schema.js';
import type { CreateFabricanteDto } from './schemas/fabricante-zod.schema.js';

@Injectable()
export class FabricantesService {
  constructor(
    @InjectModel(Fabricante.name) private fabricanteModel: Model<Fabricante>,
    @InjectModel(Produto.name) private produtoModel: Model<Produto>, // Injetado para o Caminho de Volta (Slide 12)!
  ) {}

  listar() {
    return this.fabricanteModel.find().select('-__v').exec();
  }

  async buscar(id: string) {
    if (!isValidObjectId(id)) throw new BadRequestException('ID inválido');
    const fabricante = await this.fabricanteModel.findById(id).select('-__v').exec();
    if (!fabricante) throw new NotFoundException('Fabricante não encontrada');
    return fabricante;
  }

  criar(dados: CreateFabricanteDto) {
    return this.fabricanteModel.create(dados);
  }

  // Slide 12 (Desafio Extra - Item 1): GET /fabricantes/:id/produtos -> Lista todos os produtos daquela fabricante!
  async produtosDe(id: string) {
    if (!isValidObjectId(id)) throw new BadRequestException('ID inválido');
    const existe = await this.fabricanteModel.exists({ _id: id });
    if (!existe) throw new NotFoundException('Fabricante não encontrada');

    return this.produtoModel
      .find({ fabricante: id, ativo: true })                     // Busca pelo campo de referência 'fabricante'!
      .select('-__v')
      .exec();
  }

  // Slide 12 (Desafio Extra - Item 3): Bloqueia exclusão de fabricante que possui produtos (evita fabricante: null)!
  async remover(id: string) {
    if (!isValidObjectId(id)) throw new BadRequestException('ID inválido');
    const existe = await this.fabricanteModel.exists({ _id: id });
    if (!existe) throw new NotFoundException('Fabricante não encontrada');

    const tem = await this.produtoModel.exists({ fabricante: id }); // Alguém aponta para esta fabricante?
    if (tem) {
      throw new ConflictException('Fabricante tem produtos');    // 409 Conflict!
    }

    await this.fabricanteModel.findByIdAndDelete(id).exec();     // 204 No Content
  }
}
