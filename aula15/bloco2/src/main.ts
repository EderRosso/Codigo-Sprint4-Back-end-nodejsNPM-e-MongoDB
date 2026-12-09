// Bloco 2 - src/main.ts: Servidor NestJS com resposta padrão de erros (antes do HttpErrorFilter)
import { NestFactory } from '@nestjs/core';                      // Importa o NestFactory
import { AppModule } from './app.module.js';                     // Importa o módulo principal AppModule

async function bootstrap() {                                     // Função assíncrona de inicialização
  const app = await NestFactory.create(AppModule);               // Cria a aplicação NestJS
  await app.listen(process.env.PORT ?? 3000);                    // Escuta na porta 3000
}
bootstrap();                                                     // Executa o bootstrap
