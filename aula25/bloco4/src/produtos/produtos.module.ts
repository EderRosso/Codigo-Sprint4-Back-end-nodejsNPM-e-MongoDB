// Slides 11 e 12 (Bloco 4) - src/produtos/produtos.module.ts: Registra Produto e Fabricante no forFeature
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Fabricante, FabricanteSchema } from '../fabricantes/schemas/fabricante.schema.js';
import { ProdutosController } from './produtos.controller.js';
import { ProdutosService } from './produtos.service.js';
import { Produto, ProdutoSchema } from './schemas/produto.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Produto.name, schema: ProdutoSchema },
      { name: Fabricante.name, schema: FabricanteSchema },       // Permite populate() E validar se o fabricante existe (404)!
    ]),
  ],
  controllers: [ProdutosController],
  providers: [ProdutosService],
})
export class ProdutosModule {}
