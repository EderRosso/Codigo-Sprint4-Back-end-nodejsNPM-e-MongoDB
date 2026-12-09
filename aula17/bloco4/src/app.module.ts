// Checkpoint 1 (Bloco 4) - src/app.module.ts: Organizado por recursos (livros e convidados)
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
