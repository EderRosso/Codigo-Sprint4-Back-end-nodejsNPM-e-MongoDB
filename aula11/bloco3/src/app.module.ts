// Bloco 3 - src/app.module.ts: Módulo principal com MediaController
import { Module } from '@nestjs/common';                         // Importa o decorator @Module
import { MediaController } from './media/media.controller.js';   // Importa o MediaController

@Module({
  imports: [],
  controllers: [MediaController],                                // Registra o MediaController
  providers: [],
})
export class AppModule {}                                        // Exporta o AppModule
