// Slide 12 (Bloco 4) - src/fabricantes/fabricantes.module.ts: Registra Fabricante e Produto (sem dependência circular!)
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Produto, ProdutoSchema } from '../produtos/schemas/produto.schema.js';
import { FabricantesController } from './fabricantes.controller.js';
import { FabricantesService } from './fabricantes.service.js';
import { Fabricante, FabricanteSchema } from './schemas/fabricante.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Fabricante.name, schema: FabricanteSchema },
      { name: Produto.name, schema: ProdutoSchema },             // Permite listar produtos da fabricante e bloquear DELETE (409)!
    ]),
  ],
  controllers: [FabricantesController],
  providers: [FabricantesService],
})
export class FabricantesModule {}
