// Bloco 4 - src/app.module.ts: Registra FuncionariosController (Atividade RH) e ConvidadosController/Service (Desafio Extra)
import { Module } from '@nestjs/common';                         // Importa @Module
import { FuncionariosController } from './funcionarios/funcionarios.controller.js'; // Atividade Principal (Slide 12)
import { ConvidadosController } from './convidados/convidados.controller.js';       // Desafio Extra (Slide 13)
import { ConvidadosService } from './convidados/convidados.service.js';             // Service de Convidados

@Module({
  imports: [],
  controllers: [FuncionariosController, ConvidadosController],   // Registra os dois controllers
  providers: [ConvidadosService],                                // Registra o ConvidadosService
})
export class AppModule {}                                        // Exporta o AppModule
