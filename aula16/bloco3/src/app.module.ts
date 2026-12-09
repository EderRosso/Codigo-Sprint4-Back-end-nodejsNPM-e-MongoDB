// Bloco 3 - src/app.module.ts: Registra ConvidadosController e ConvidadosService
import { Module } from '@nestjs/common';                         // Importa @Module
import { ConvidadosController } from './convidados/convidados.controller.js';
import { ConvidadosService } from './convidados/convidados.service.js';

@Module({
  imports: [],
  controllers: [ConvidadosController],                           // Registra ConvidadosController
  providers: [ConvidadosService],                                // Registra ConvidadosService
})
export class AppModule {}                                        // Exporta AppModule
