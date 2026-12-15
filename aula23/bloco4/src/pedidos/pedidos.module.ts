// Slide 11 (Questão 20) - src/pedidos/pedidos.module.ts: Registra Model<Pedido> via forFeature
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PedidosController } from './pedidos.controller.js';
import { PedidosService } from './pedidos.service.js';
import { Pedido, PedidoSchema } from './schemas/pedido.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([                                  // 'Pedido' -> coleção 'pedidos' no MongoDB!
      { name: Pedido.name, schema: PedidoSchema },
    ]),
  ],
  controllers: [PedidosController],
  providers: [PedidosService],
})
export class PedidosModule {}
