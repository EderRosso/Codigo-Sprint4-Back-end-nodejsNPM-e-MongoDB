// Bloco 2 - src/main.ts: Inicializa o servidor NestJS na porta 3000
import { NestFactory } from '@nestjs/core';                      // Fábrica principal do NestJS
import { AppModule } from './app.module.js';                     // Módulo raiz da aplicação

async function bootstrap() {                                       // Função assíncrona de inicialização
  const app = await NestFactory.create(AppModule);                 // Cria a instância da API NestJS
  await app.listen(process.env.PORT ?? 3000);                      // Sobe o servidor HTTP na porta 3000 (ou PORT do .env)
}

bootstrap();                                                       // Dispara o arranque do servidor
