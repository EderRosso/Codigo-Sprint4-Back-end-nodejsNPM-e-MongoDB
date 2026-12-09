// Slide 10 (Bloco 3) - src/app.module.ts: Registra LivrosController, ConvidadosController e ConvidadosService
import { Module } from '@nestjs/common';
import { LivrosController } from './livros/livros.controller.js';
import { ConvidadosController } from './convidados/convidados.controller.js';
import { ConvidadosService } from './convidados/convidados.service.js';

@Module({
  imports: [],
  controllers: [LivrosController, ConvidadosController],
  providers: [ConvidadosService],
})
export class AppModule {}
