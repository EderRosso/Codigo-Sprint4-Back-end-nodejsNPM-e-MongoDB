// Slides 11 e 12 (Bloco 4) - src/app.module.ts: Atlas + ProdutosModule + PedidosModule + ConvidadosModule (Soft Delete!)
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ConvidadosModule } from './convidados/convidados.module.js'; // Slide 12 (Item 3): Soft delete de convidados no banco!
import { PedidosModule } from './pedidos/pedidos.module.js';          // Slide 9: Proteção contra registros órfãos
import { ProdutosModule } from './produtos/produtos.module.js';       // Slide 11 (Atividade) + Slide 12 (Lixeira + deleteMany)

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
    PedidosModule,
    ConvidadosModule,
  ],
})
export class AppModule {}
