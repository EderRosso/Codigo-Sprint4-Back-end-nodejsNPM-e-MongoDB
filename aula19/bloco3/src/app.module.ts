// Slides 7, 8 e 10 (Bloco 3) - src/app.module.ts: ConfigModule + MongooseModule.forRootAsync + onConnectionCreate
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';    // Lê o .env pelo ConfigService
import { MongooseModule } from '@nestjs/mongoose';               // Conecta o NestJS ao MongoDB via Mongoose
import { Schema } from 'mongoose';                               // Schema simples temporário (Schema formal chega na Aula 20!)
import { ProdutosController } from './produtos/produtos.controller.js';
import { ProdutosService } from './produtos/produtos.service.js';

@Module({
  imports: [
    // Slide 7: Lê o arquivo .env da raiz e torna o ConfigService global
    ConfigModule.forRoot({ isGlobal: true }),

    // Slides 7 e 8: Abre um pool único de conexões lendo DATABASE_URL do ConfigService
    MongooseModule.forRootAsync({
      inject: [ConfigService],                                   // Injeta o ConfigService no useFactory
      useFactory: (config: ConfigService) => ({
        uri: config.get<string>('DATABASE_URL'),                 // Lê a string de conexão do .env
        onConnectionCreate: (conn) => {                          // Slide 8: Monitora os eventos da conexão:
          conn.on('connected', () =>
            console.log('✅ MongoDB conectado'),
          );
          conn.on('disconnected', () =>
            console.log('⚠️  MongoDB desconectado'),
          );
          conn.on('reconnected', () =>
            console.log('🔄 MongoDB reconectado'),
          );
          return conn;                                           // Devolve a conexão para o Mongoose continuar!
        },
      }),
    }),

    // Prévia do Slide 10: disponibiliza o Model 'Produto' lendo a coleção 'produtos' do banco 'loja'
    MongooseModule.forFeature([
      {
        name: 'Produto',
        schema: new Schema({}, { strict: false, collection: 'produtos' }),
      },
    ]),
  ],
  controllers: [ProdutosController],
  providers: [ProdutosService],
})
export class AppModule {}
