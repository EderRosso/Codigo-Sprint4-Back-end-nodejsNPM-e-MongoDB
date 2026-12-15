// Slides 7 e 9 (Bloco 3) - src/app.module.ts: Conexão global Atlas + ProdutosModule + PedidosModule
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { PedidosModule } from './pedidos/pedidos.module.js';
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
    PedidosModule,                                               // Permite testar a regra de registros órfãos (Slide 9)!
  ],
})
export class AppModule {}
