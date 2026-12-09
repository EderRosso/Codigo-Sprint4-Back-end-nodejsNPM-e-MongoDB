// Slide 6 (Bloco 2) - src/app.module.ts: Módulo principal registrando o MediaController
import { Module } from '@nestjs/common';                         // Importa o decorator @Module
import { MediaController } from './media/media.controller.js';   // Importa o MediaController gerado com nest g controller media

@Module({
  imports: [],
  controllers: [MediaController],                                // Registra o MediaController no módulo principal
  providers: [],
})
export class AppModule {}                                        // Exporta a classe AppModule
