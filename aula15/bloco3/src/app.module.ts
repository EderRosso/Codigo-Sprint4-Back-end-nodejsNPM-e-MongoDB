// Bloco 3 - src/app.module.ts: Módulo principal registrando ProdutosController
import { Module } from '@nestjs/common';                         // Importa @Module
import { ProdutosController } from './produtos/produtos.controller.js'; // Importa ProdutosController

@Module({
  imports: [],
  controllers: [ProdutosController],                             // Registra ProdutosController
  providers: [],
})
export class AppModule {}                                        // Exporta AppModule
