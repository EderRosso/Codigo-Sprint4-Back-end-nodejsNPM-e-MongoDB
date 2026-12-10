// Slide 12 (Desafio Extra - Item 3) - src/convidados/convidados.module.ts: Registra Model<Convidado> com forFeature
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConvidadosController } from './convidados.controller.js';
import { ConvidadosService } from './convidados.service.js';
import { Convidado, ConvidadoSchema } from './schemas/convidado.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([                                  // 'Convidado' -> coleção 'convidados' no MongoDB!
      { name: Convidado.name, schema: ConvidadoSchema },
    ]),
  ],
  controllers: [ConvidadosController],
  providers: [ConvidadosService],
})
export class ConvidadosModule {}
