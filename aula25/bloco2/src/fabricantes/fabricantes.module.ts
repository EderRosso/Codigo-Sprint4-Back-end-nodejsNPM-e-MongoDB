// Bloco 2 - src/fabricantes/fabricantes.module.ts: Registra Model<Fabricante> via forFeature
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { FabricantesController } from './fabricantes.controller.js';
import { FabricantesService } from './fabricantes.service.js';
import { Fabricante, FabricanteSchema } from './schemas/fabricante.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([                                  // 'Fabricante' -> coleção 'fabricantes' no MongoDB!
      { name: Fabricante.name, schema: FabricanteSchema },
    ]),
  ],
  controllers: [FabricantesController],
  providers: [FabricantesService],
})
export class FabricantesModule {}
