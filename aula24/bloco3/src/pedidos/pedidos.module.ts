// Slide 9 (Bloco 3) - src/pedidos/pedidos.module.ts: Registra Model<Pedido> e exporta MongooseModule para o ProdutosModule
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PedidosController } from './pedidos.controller.js';
import { PedidosService } from './pedidos.service.js';
import { Pedido, PedidoSchema } from './schemas/pedido.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Pedido.name, schema: PedidoSchema },
    ]),
  ],
  controllers: [PedidosController],
  providers: [PedidosService],
  exports: [MongooseModule],                                     // Permite injetar Model<Pedido> no ProdutosService!
})
export class PedidosModule {}
