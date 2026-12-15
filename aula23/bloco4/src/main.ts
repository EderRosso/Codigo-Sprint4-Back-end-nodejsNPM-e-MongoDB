// Slides 10 e 11 (Bloco 4) - src/main.ts: Inicializa o servidor NestJS na porta 3000
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}

bootstrap();
