// Slide 11 (Desafio Extra - Item 3 / Questão 20) - src/pedidos/pedidos.service.ts: Status só muda de 'pendente' para 'enviado'!
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { Pedido } from './schemas/pedido.schema.js';
import type { CreatePedidoDto } from './schemas/pedido-zod.schema.js';

@Injectable()
export class PedidosService {
  constructor(
    @InjectModel(Pedido.name) private pedidoModel: Model<Pedido>,
  ) {}

  listar() {
    return this.pedidoModel.find().select('-__v').exec();
  }

  // Todo pedido nasce com status: 'pendente' (definido no default do Schema!)
  async criar(dados: CreatePedidoDto) {
    return this.pedidoModel.create({ ...dados, status: 'pendente' });
  }

  // Slide 11 (Questão 20): Transição de estado ATÔMICA -> só muda para 'enviado' SE o status atual for 'pendente'!
  async enviar(id: string) {
    if (!isValidObjectId(id)) {
      throw new BadRequestException('ID inválido');
    }

    const pedido = await this.pedidoModel
      .findOneAndUpdate(
        { _id: id, status: 'pendente' },                         // Filtro condicional: exige que esteja 'pendente'!
        { $set: { status: 'enviado' } },                         // Nova etapa permitida do enum
        { new: true, runValidators: true },                      // Devolve o pedido atualizado + valida enum
      )
      .select('-__v')
      .exec();

    if (!pedido) {
      const existe = await this.pedidoModel.exists({ _id: id });
      if (!existe) {
        throw new NotFoundException('Pedido não encontrado');    // 404 se o ID não existir
      }
      throw new BadRequestException(                             // 400 se já estiver enviado, entregue ou cancelado!
        'Pedido só pode mudar para enviado quando estiver pendente',
      );
    }

    return pedido;
  }
}
