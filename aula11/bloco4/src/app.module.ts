// Bloco 4 - src/app.module.ts: Registra MediaController (Atividade) e ConvidadosController/Service (Desafio Extra)
import { Module } from '@nestjs/common';                         // Importa o decorator @Module
import { MediaController } from './media/media.controller.js';   // Controller da Atividade Principal (Slide 13)
import { ConvidadosController } from './convidados/convidados.controller.js'; // Controller do Desafio Extra (Slide 14)
import { ConvidadosService } from './convidados/convidados.service.js';       // Service de Convidados

@Module({
  imports: [],
  controllers: [MediaController, ConvidadosController],          // Registra os dois controllers
  providers: [ConvidadosService],                                // Registra o ConvidadosService para injeção de dependência
})
export class AppModule {}                                        // Exporta o AppModule
