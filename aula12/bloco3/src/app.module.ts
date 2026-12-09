// Bloco 3 - src/app.module.ts: Registra InfoController, ConvidadosController e ConvidadosService
import { Module } from '@nestjs/common';                         // Importa o decorator @Module
import { InfoController } from './info/info.controller.js';      // Importa InfoController (Slides 6, 9 e 10)
import { ConvidadosController } from './convidados/convidados.controller.js'; // Importa ConvidadosController (Slide 8)
import { ConvidadosService } from './convidados/convidados.service.js';       // Importa ConvidadosService (Slide 8)

@Module({
  imports: [],
  controllers: [InfoController, ConvidadosController],           // Registra os controllers do Bloco 3
  providers: [ConvidadosService],                                // Registra o service de convidados
})
export class AppModule {}                                        // Exporta o AppModule
