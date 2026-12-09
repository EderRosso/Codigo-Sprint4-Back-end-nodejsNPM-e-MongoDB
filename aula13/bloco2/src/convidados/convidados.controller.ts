// Bloco 2 - src/convidados/convidados.controller.ts: Controller simples para testar o LoggerMiddleware no terminal
import { Controller, Get } from '@nestjs/common';                // Importa @Controller e @Get

@Controller('convidados')                                        // Define o prefixo '/convidados'
export class ConvidadosController {                              // Exporta ConvidadosController
  @Get()                                                         // Atende GET http://localhost:3000/convidados
  listar() {                                                     // Método listar()
    return [                                                     // Devolve a lista de convidados (Status 200 OK)
      { id: 1, nome: 'Ana', idade: 28 },
      { id: 2, nome: 'Bruno', idade: 17 },
    ];                                                           // Fecha o array
  }                                                              // Fecha listar()
}                                                                // Fecha ConvidadosController
