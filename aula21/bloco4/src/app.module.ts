// Slides 11 e 12 (Bloco 4) - src/app.module.ts: Conexão global Atlas + ProdutosModule + ConvidadosModule (Desafio Extra)
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ConvidadosModule } from './convidados/convidados.module.js'; // Desafio Extra (Slide 12 - Item 3): convidados no MongoDB!
import { ProdutosModule } from './produtos/produtos.module.js';       // Atividade Principal (Slide 11) + Lote (Slide 12 - Itens 1 e 2)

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
    ProdutosModule,                                                   // Rotas /produtos e /produtos/lote
    ConvidadosModule,                                                 // Rotas /convidados persistidos no MongoDB
  ],
})
export class AppModule {}
