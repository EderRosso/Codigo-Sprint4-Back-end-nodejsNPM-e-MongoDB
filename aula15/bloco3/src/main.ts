// Slide 10 (Bloco 3) - src/main.ts: Ligando o HttpErrorFilter globalmente em toda a API
import { NestFactory } from '@nestjs/core';                      // Importa o NestFactory
import { NestExpressApplication } from '@nestjs/platform-express'; // Importa NestExpressApplication
import { AppModule } from './app.module.js';                     // Importa o AppModule
import { HttpErrorFilter } from './http-error/http-error.filter.js'; // Importa o nosso filtro global de erros

async function bootstrap() {                                     // Função assíncrona de inicialização
  const app = await NestFactory.create<NestExpressApplication>(  // Cria a aplicação NestJS
    AppModule,
  );

  // Slide 10: Registra o HttpErrorFilter globalmente — vale para todas as rotas e pipes da API!
  app.useGlobalFilters(new HttpErrorFilter());

  await app.listen(process.env.PORT ?? 3000);                    // Escuta na porta 3000
}
bootstrap();                                                     // Executa o bootstrap
