// Slide 9 (Bloco 3) - src/app.module.ts: Aplicando LoggerMiddleware global e SupervisorMiddleware só no AdminController
import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common'; // Importa NestModule e MiddlewareConsumer
import { AdminController } from './admin/admin.controller.js';           // Importa AdminController
import { ConvidadosController } from './convidados/convidados.controller.js'; // Importa ConvidadosController
import { LoggerMiddleware } from './logger/logger.middleware.js';        // Importa LoggerMiddleware
import { SupervisorMiddleware } from './supervisor/supervisor.middleware.js'; // Importa SupervisorMiddleware

@Module({
  imports: [],
  controllers: [AdminController, ConvidadosController],          // Registra os controllers
  providers: [],
})
export class AppModule implements NestModule {                   // Implementa NestModule para configurar middlewares
  configure(consumer: MiddlewareConsumer) {                      // Método de configuração dos pedágios:
    // Slide 9 (1º exemplo): LoggerMiddleware roda em TODAS as rotas ('*')
    consumer
      .apply(LoggerMiddleware)
      .forRoutes('*');

    // Slide 9 (2º exemplo): SupervisorMiddleware roda SOMENTE nas rotas do AdminController (/admin e /admin/relatorio)
    consumer
      .apply(SupervisorMiddleware)
      .forRoutes(AdminController);
  }                                                              // Fecha configure()
}                                                                // Fecha AppModule
