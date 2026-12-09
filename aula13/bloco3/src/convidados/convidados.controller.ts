// Bloco 3 - src/convidados/convidados.controller.ts: Rota pública (não passa pelo SupervisorMiddleware)
import { Controller, Get } from '@nestjs/common';                // Importa @Controller e @Get

@Controller('convidados')                                        // Define o prefixo '/convidados'
export class ConvidadosController {                              // Exporta ConvidadosController
  @Get()                                                         // Atende GET http://localhost:3000/convidados
  listar() {                                                     // Passa apenas pelo LoggerMiddleware (continua pública!)
    return [
      { id: 1, nome: 'Ana', idade: 28 },
      { id: 2, nome: 'Bruno', idade: 17 },
    ];
  }                                                              // Fecha listar()
}                                                                // Fecha ConvidadosController
