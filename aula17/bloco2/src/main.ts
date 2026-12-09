// Slides 5 e 8 (Bloco 2) - src/main.ts: Configurando o Swagger ('API Convidados') em /docs antes do app.listen()
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'; // Importa o construtor e o módulo do Swagger
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Slide 5 e Slide 8: Monta as informações do cardápio OpenAPI/Swagger:
  const config = new DocumentBuilder()
    .setTitle('API Convidados')                                  // Título da documentação
    .setDescription('Projeto da UC Codificação para Back-End')   // Descrição da API
    .setVersion('1.0')                                           // Versão da API
    .addTag('convidados')                                        // Agrupamento principal
    .addBearerAuth()                                             // Slide 8: Habilita o botão Authorize e o cadeado nas rotas
    .build();

  const documento = SwaggerModule.createDocument(app, config);   // Gera o JSON OpenAPI lendo os controllers
  SwaggerModule.setup('docs', app, documento);                   // Publica em http://localhost:3000/docs (SEMPRE antes do listen!)

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
