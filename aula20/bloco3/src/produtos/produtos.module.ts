// Slide 8 (Bloco 3) - src/produtos/produtos.module.ts: Registrando o Model Produto com MongooseModule.forFeature()
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Produto, ProdutoSchema } from './schemas/produto.schema.js';
import { ProdutosController } from './produtos.controller.js';
import { ProdutosService } from './produtos.service.js';

@Module({
  imports: [
    // Registra o Model 'Produto' (coleção 'produtos') para injeção no ProdutosService:
    MongooseModule.forFeature([
      { name: Produto.name, schema: ProdutoSchema },
    ]),
  ],
  controllers: [ProdutosController],
  providers: [ProdutosService],
})
export class ProdutosModule {}
