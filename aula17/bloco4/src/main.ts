// Checkpoint 1 (Bloco 4) - src/main.ts: Swagger (/docs) + BearerAuth + HttpErrorFilter global
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';
import { HttpErrorFilter } from './filters/http-error/http-error.filter.js';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Critério 3 do Checkpoint 1: Padroniza todos os erros da API (statusCode, message, timestamp, path)
  app.useGlobalFilters(new HttpErrorFilter());

  // Critério 5 do Checkpoint 1: Configura o cardápio interativo Swagger em /docs antes do listen()
  const config = new DocumentBuilder()
    .setTitle('Biblioteca API')
    .setDescription('Entrega do Checkpoint 1 — API em memória com CRUD, Zod, Filtro Global e Swagger')
    .setVersion('1.0')
    .addTag('livros', 'Consulta e filtros do acervo de livros')
    .addTag('convidados', 'CRUD completo de convidados validado com Zod')
    .addBearerAuth()
    .build();

  const documento = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, documento);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
