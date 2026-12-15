// Slide 9 (Bloco 3) - src/pedidos/pedidos.service.ts: Cria e lista pedidos para testar a proteção contra registros órfãos
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Pedido } from './schemas/pedido.schema.js';

@Injectable()
export class PedidosService {
  constructor(
    @InjectModel(Pedido.name) private pedidoModel: Model<Pedido>,
  ) {}

  listar() {
    return this.pedidoModel.find().select('-__v').exec();
  }

  criar(dados: { cliente: string; itens: { produto: string; qtd: number }[] }) {
    return this.pedidoModel.create(dados);
  }
}
