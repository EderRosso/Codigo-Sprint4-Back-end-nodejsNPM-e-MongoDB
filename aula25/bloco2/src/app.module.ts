// Slides 5 e 6 (Bloco 2) - src/app.module.ts: Atlas + FabricantesModule + ProdutosModule
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { FabricantesModule } from './fabricantes/fabricantes.module.js';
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
    FabricantesModule,                                           // Nova coleção 'fabricantes'
    ProdutosModule,                                              // Coleção 'produtos' agora ligada por referência!
  ],
})
export class AppModule {}
