// Bloco 2 - src/app.module.ts: Conexão global com o MongoDB Atlas (forRootAsync) + ProdutosModule
import { Module } from '@nestjs/common';                         // Decorator @Module
import { ConfigModule, ConfigService } from '@nestjs/config';      // Leitura segura do arquivo .env
import { MongooseModule } from '@nestjs/mongoose';                 // Integração oficial NestJS + Mongoose
import { ProdutosModule } from './produtos/produtos.module.js';    // Módulo de domínio de Produtos

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),                      // Carrega .env e disponibiliza ConfigService em toda a API
    MongooseModule.forRootAsync({                                  // Abre o pool global de conexões com o Atlas
      inject: [ConfigService],                                     // Injeta ConfigService para ler DATABASE_URL
      useFactory: (config: ConfigService) => ({
        uri: config.get<string>('DATABASE_URL'),                   // String de conexão (mongodb+srv://.../loja)
        onConnectionCreate: (conn) => {                            // Escuta eventos do ciclo de vida da conexão
          conn.on('connected', () => console.log('✅ MongoDB conectado'));
          conn.on('disconnected', () => console.log('⚠️  MongoDB desconectado'));
          return conn;
        },
      }),
    }),
    ProdutosModule,                                                // Registra as rotas e o Model de Produtos
  ],
})
export class AppModule {}
