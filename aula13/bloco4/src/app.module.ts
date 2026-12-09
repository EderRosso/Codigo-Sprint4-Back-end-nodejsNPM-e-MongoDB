// Slides 12 e 13 (Bloco 4) - src/app.module.ts: Gabarito completo com Logger, Supervisor e ApiKeyMiddleware
import {
  Module,
  NestModule,
  MiddlewareConsumer,
  RequestMethod,
} from '@nestjs/common';                                         // Importa NestModule, MiddlewareConsumer e RequestMethod
import { AdminController } from './admin/admin.controller.js';
import { ConvidadosController } from './convidados/convidados.controller.js';
import { ConvidadosService } from './convidados/convidados.service.js';
import { InfoController } from './info/info.controller.js';
import { LoggerMiddleware } from './logger/logger.middleware.js';
import { SupervisorMiddleware } from './supervisor/supervisor.middleware.js';
import { ApiKeyMiddleware } from './api-key/api-key.middleware.js';

@Module({
  imports: [],
  controllers: [AdminController, ConvidadosController, InfoController],
  providers: [ConvidadosService],
})
export class AppModule implements NestModule {                   // Slide 7 e 11: implements NestModule habilita o configure()
  configure(consumer: MiddlewareConsumer) {                      // Configura em quais rotas cada middleware vai rodar:

    // Slide 12 (Passo 1): LoggerMiddleware aplicado em TODAS as rotas ('*')
    consumer
      .apply(LoggerMiddleware)
      .forRoutes('*');

    // Slide 12 (Passo 5): SupervisorMiddleware aplicado SÓ no AdminController (/admin e /admin/relatorio)
    consumer
      .apply(SupervisorMiddleware)
      .forRoutes(AdminController);

    // Slide 13 (Desafio Extra): ApiKeyMiddleware só em POST/PUT/PATCH/DELETE de /convidados e em GET /info/secreto
    consumer
      .apply(ApiKeyMiddleware)
      .forRoutes(
        { path: 'convidados', method: RequestMethod.POST },
        { path: 'convidados/*path', method: RequestMethod.PUT },
        { path: 'convidados/*path', method: RequestMethod.PATCH },
        { path: 'convidados/*path', method: RequestMethod.DELETE },
        { path: 'info/secreto', method: RequestMethod.GET },
      );
  }                                                              // Fecha configure()
}                                                                // Fecha AppModule
