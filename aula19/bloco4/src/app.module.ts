// Slides 12 e 13 (Bloco 4) - GABARITO: API Conectada ao MongoDB Atlas com ConfigModule + Monitoramento + Saúde
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { Schema } from 'mongoose';
import { ProdutosController } from './produtos/produtos.controller.js';
import { ProdutosService } from './produtos/produtos.service.js';
import { SaudeController } from './saude/saude.controller.js';

@Module({
  imports: [
    // Slide 12 (Passo 3): ConfigModule lê automaticamente o arquivo .env da raiz
    ConfigModule.forRoot({ isGlobal: true }),

    // Slide 12 (Passos 3 e 4): Conecta via forRootAsync e monitora os eventos da conexão
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        uri: config.get<string>('DATABASE_URL'),
        onConnectionCreate: (conn) => {
          conn.on('connected', () =>
            console.log('✅ MongoDB conectado'),
          );
          conn.on('disconnected', () =>
            console.log('⚠️  MongoDB desconectado'),
          );
          conn.on('reconnected', () =>
            console.log('🔄 MongoDB reconectado'),
          );
          return conn;
        },
      }),
    }),

    // Prévia do Slide 10: Model 'Produto' lendo a coleção 'produtos' criada na Aula 18
    MongooseModule.forFeature([
      {
        name: 'Produto',
        schema: new Schema({}, { strict: false, collection: 'produtos' }),
      },
    ]),
  ],
  controllers: [ProdutosController, SaudeController],
  providers: [ProdutosService],
})
export class AppModule {}
