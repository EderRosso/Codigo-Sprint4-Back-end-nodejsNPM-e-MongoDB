// Bloco 2 - src/app.module.ts: Módulo principal registrando o InfoController
import { Module } from '@nestjs/common';                         // Importa o decorator @Module
import { InfoController } from './info/info.controller.js';      // Importa o InfoController gerado com nest g controller info

@Module({
  imports: [],
  controllers: [InfoController],                                 // Registra o InfoController
  providers: [],
})
export class AppModule {}                                        // Exporta o AppModule
