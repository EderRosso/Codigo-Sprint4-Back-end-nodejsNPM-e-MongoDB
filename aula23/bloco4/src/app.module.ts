// Slides 10 e 11 (Bloco 4) - src/app.module.ts: Conexão global Atlas + ProdutosModule + PedidosModule (Questão 20)
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { PedidosModule } from './pedidos/pedidos.module.js';       // Slide 11 (Item 3 - Questão 20): status de pedido!
import { ProdutosModule } from './produtos/produtos.module.js';     // Slide 10 (Atividade) + Slide 11 (Itens 1 e 2: baixa segura)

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
    ProdutosModule,                                                 // /produtos, /produtos/:id/estoque e /produtos/:id/baixa
    PedidosModule,                                                  // /pedidos e /pedidos/:id/enviar (pendente -> enviado)
  ],
})
export class AppModule {}
