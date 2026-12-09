// Slide 11 (Bloco 3) - src/main.ts: Servindo a pasta 'uploads' como arquivos estáticos pela URL
import { NestFactory } from '@nestjs/core';                      // Importa a fábrica de aplicações do NestJS
import { NestExpressApplication } from '@nestjs/platform-express'; // Importa a interface do Express para habilitar useStaticAssets
import { AppModule } from './app.module.js';                     // Importa o módulo principal AppModule

async function bootstrap() {                                     // Função assíncrona que inicializa o servidor
  const app = await NestFactory.create<NestExpressApplication>(  // Cria a aplicação tipada como NestExpressApplication
    AppModule,
  );

  // Slide 11: Expõe a pasta './uploads' na URL 'http://localhost:3000/uploads/...'
  app.useStaticAssets('uploads', { prefix: '/uploads' });

  await app.listen(process.env.PORT ?? 3000);                    // Inicia o servidor na porta 3000
}
bootstrap();                                                     // Executa o bootstrap
