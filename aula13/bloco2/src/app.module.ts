// Slide 7 (Bloco 2) - src/app.module.ts: Registrando o LoggerMiddleware em todas as rotas ('*')
import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common'; // Importa NestModule e MiddlewareConsumer
import { ConvidadosController } from './convidados/convidados.controller.js';
import { LoggerMiddleware } from './logger/logger.middleware.js';        // Importa o LoggerMiddleware

@Module({
  imports: [],
  controllers: [ConvidadosController],                           // Registra o ConvidadosController para testarmos as requisições
  providers: [],
})
export class AppModule implements NestModule {                   // Slide 7: implements NestModule habilita o método configure()
  configure(c: MiddlewareConsumer) {                             // Recebe o MiddlewareConsumer (o configurador de pedágios)
    c.apply(LoggerMiddleware)                                    // Aplica o LoggerMiddleware...
      .forRoutes('*');                                           // ...em TODAS as rotas do servidor ('*')!
  }                                                              // Fecha configure()
}                                                                // Fecha AppModule
