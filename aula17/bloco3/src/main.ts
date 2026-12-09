// Slide 10 (Bloco 3) - src/main.ts: Swagger configurado como "Biblioteca API" v1.0 com tags livros e convidados
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Slide 10 (Passos 1 e 2): Título "Biblioteca API", versão 1.0, tags livros e convidados
  const config = new DocumentBuilder()
    .setTitle('Biblioteca API')
    .setDescription('API da Biblioteca Digital e gestão de convidados')
    .setVersion('1.0')
    .addTag('livros')
    .addTag('convidados')
    .build();

  const documento = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, documento);                   // Publica em http://localhost:3000/docs

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
