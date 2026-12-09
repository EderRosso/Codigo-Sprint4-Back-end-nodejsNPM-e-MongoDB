// Slide 10 e 12 (Passo 4) - src/main.ts: Ligando o HttpErrorFilter globalmente na API
import { NestFactory } from '@nestjs/core';                      // Importa o NestFactory
import { NestExpressApplication } from '@nestjs/platform-express'; // Importa NestExpressApplication
import { AppModule } from './app.module.js';                     // Importa o AppModule
import { HttpErrorFilter } from './http-error/http-error.filter.js'; // Importa o HttpErrorFilter

async function bootstrap() {                                     // Função assíncrona de inicialização
  const app = await NestFactory.create<NestExpressApplication>(  // Cria a aplicação NestJS
    AppModule,
  );

  // Slide 12 (Passo 4): Todas as exceções HTTP (Produtos, Convidados e ParseIntPipe) saem padronizadas!
  app.useGlobalFilters(new HttpErrorFilter());

  await app.listen(process.env.PORT ?? 3000);                    // Escuta na porta 3000
}
bootstrap();                                                     // Executa o bootstrap
