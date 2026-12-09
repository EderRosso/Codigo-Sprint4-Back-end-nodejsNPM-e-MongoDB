// Bloco 4 - src/app.module.ts: Registra ProdutosController (Atividade) e ConvidadosController/Service (Desafio Extra)
import { Module } from '@nestjs/common';                         // Importa @Module
import { ProdutosController } from './produtos/produtos.controller.js'; // Controller da Atividade Principal (Slide 12)
import { ConvidadosController } from './convidados/convidados.controller.js'; // Controller do Desafio Extra (Slide 13)
import { ConvidadosService } from './convidados/convidados.service.js';       // Service de Convidados

@Module({
  imports: [],
  controllers: [ProdutosController, ConvidadosController],       // Registra os dois controllers
  providers: [ConvidadosService],                                // Registra o ConvidadosService
})
export class AppModule {}                                        // Exporta o AppModule
