// Bloco 2 - src/main.ts: Ponto de entrada do servidor NestJS na porta 3000
import { NestFactory } from '@nestjs/core';                      // Importa a fábrica de aplicações do NestJS
import { AppModule } from './app.module.js';                     // Importa o módulo principal AppModule

async function bootstrap() {                                     // Função assíncrona que inicializa o servidor
  const app = await NestFactory.create(AppModule);               // Cria a instância da aplicação NestJS
  await app.listen(process.env.PORT ?? 3000);                    // Coloca o servidor para escutar na porta 3000
}
bootstrap();                                                     // Executa a inicialização
