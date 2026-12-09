// Bloco 4 - src/app.module.ts: Registra InfoController (Atividade) e ConvidadosController/Service (Desafio Extra)
import { Module } from '@nestjs/common';                         // Importa o decorator @Module
import { InfoController } from './info/info.controller.js';      // Controller da Atividade Principal (Slide 12) + Visitas (Slide 13)
import { ConvidadosController } from './convidados/convidados.controller.js'; // Controller do Desafio Extra (Slide 13)
import { ConvidadosService } from './convidados/convidados.service.js';       // Service de Convidados

@Module({
  imports: [],
  controllers: [InfoController, ConvidadosController],           // Registra os dois controllers
  providers: [ConvidadosService],                                // Registra o ConvidadosService
})
export class AppModule {}                                        // Exporta o AppModule
