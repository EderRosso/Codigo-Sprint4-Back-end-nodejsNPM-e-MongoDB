// Slide 13 (Bloco 4) - GABARITO DESAFIO EXTRA: Rota GET /saude verificando o readyState da conexão Mongoose!
import { Controller, Get } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';             // Injeta a conexão do pool do Mongoose
import type { Connection } from 'mongoose';                      // Tipo Connection do Mongoose

@Controller('saude')                                             // Define a rota '/saude'
export class SaudeController {
  constructor(
    @InjectConnection() private con: Connection,                 // Recebe a conexão ativa do Mongoose
  ) {}

  // Slide 13: GET http://localhost:3000/saude -> readyState === 1 significa conectado ('ok')!
  // Estados possíveis: 0 = disconnected | 1 = connected | 2 = connecting | 3 = disconnecting
  @Get()
  status() {
    return {
      banco: this.con.readyState === 1 ? 'ok' : 'fora',          // Responde 'ok' se readyState === 1, senão 'fora'
      readyState: this.con.readyState,
    };
  }
}
