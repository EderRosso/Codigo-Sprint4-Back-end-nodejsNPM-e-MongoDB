// Bloco 4 - src/pedidos/pedidos.module.ts: Exporta MongooseModule para checagem de registros órfãos em Produtos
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
  exports: [MongooseModule],
})
export class PedidosModule {}
