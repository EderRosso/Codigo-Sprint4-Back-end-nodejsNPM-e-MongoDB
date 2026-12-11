// Slides 12 e 13 (Bloco 4) - src/app.module.ts: Conexão global Atlas (forRootAsync) + ProdutosModule
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ProdutosModule } from './produtos/produtos.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        uri: config.get<string>('DATABASE_URL'),
        onConnectionCreate: (conn) => {
          conn.on('connected', () => console.log('✅ MongoDB conectado'));
          conn.on('disconnected', () => console.log('⚠️  MongoDB desconectado'));
          return conn;
        },
      }),
    }),
    ProdutosModule,
  ],
})
export class AppModule {}
