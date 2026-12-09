// Bloco 2 - src/main.ts: Inicializa o servidor NestJS na porta 3000
import { NestFactory } from '@nestjs/core';                      // Importa a fábrica de aplicações do NestJS
import { AppModule } from './app.module.js';                     // Importa o módulo principal AppModule

async function bootstrap() {                                     // Função assíncrona que inicia o servidor
  const app = await NestFactory.create(AppModule);               // Cria a aplicação NestJS
  await app.listen(process.env.PORT ?? 3000);                    // Escuta na porta 3000
}
bootstrap();                                                     // Executa a inicialização
