// Bloco 3 - src/produtos/produtos.module.ts: Registra Model<Produto> e importa PedidosModule (para checar registros órfãos!)
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PedidosModule } from '../pedidos/pedidos.module.js';
import { ProdutosController } from './produtos.controller.js';
import { ProdutosService } from './produtos.service.js';
import { Produto, ProdutoSchema } from './schemas/produto.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Produto.name, schema: ProdutoSchema },
    ]),
    PedidosModule,                                               // Disponibiliza Model<Pedido> para evitar registros órfãos!
  ],
  controllers: [ProdutosController],
  providers: [ProdutosService],
})
export class ProdutosModule {}
