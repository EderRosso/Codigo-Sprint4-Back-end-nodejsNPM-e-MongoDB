// Bloco 2 - src/produtos/produtos.module.ts: Registra o Model Produto no módulo via forFeature
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProdutosController } from './produtos.controller.js';
import { ProdutosService } from './produtos.service.js';
import { Produto, ProdutoSchema } from './schemas/produto.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([                                  // Constrói a fábrica Model<Produto> para este módulo
      { name: Produto.name, schema: ProdutoSchema },             // 'Produto' -> coleção 'produtos' no MongoDB
    ]),
  ],
  controllers: [ProdutosController],                             // Rota /produtos
  providers: [ProdutosService],                                  // Lógica de negócio com acesso ao banco
})
export class ProdutosModule {}
