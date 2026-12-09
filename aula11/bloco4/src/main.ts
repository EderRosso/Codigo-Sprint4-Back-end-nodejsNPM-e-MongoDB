// Slide 11 e 13 (Bloco 4) - src/main.ts: Servindo a pasta 'uploads' pela URL '/uploads'
import { NestFactory } from '@nestjs/core';                      // Importa o NestFactory
import { NestExpressApplication } from '@nestjs/platform-express'; // Importa NestExpressApplication para habilitar useStaticAssets
import { AppModule } from './app.module.js';                     // Importa o AppModule

async function bootstrap() {                                     // Função de inicialização do servidor
  const app = await NestFactory.create<NestExpressApplication>(  // Cria a aplicação com suporte aos métodos nativos do Express
    AppModule,
  );

  // Slide 11 e 13 (Passo 5): Permite abrir as fotos no navegador em http://localhost:3000/uploads/<arquivo>
  app.useStaticAssets('uploads', { prefix: '/uploads' });

  await app.listen(process.env.PORT ?? 3000);                    // Escuta na porta 3000
}
bootstrap();                                                     // Inicia a aplicação
