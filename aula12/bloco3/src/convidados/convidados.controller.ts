// Slide 8 (Bloco 3) - src/convidados/convidados.controller.ts: Definindo headers fixos (@Header) e calculados (@Res)
import { Controller, Get, Header, Res } from '@nestjs/common';   // Importa @Header e @Res do NestJS
import type { Response } from 'express';                         // Slide 11: Importa o tipo Response do Express
import { ConvidadosService } from './convidados.service.js';     // Importa o ConvidadosService

@Controller('convidados')                                        // Define o prefixo '/convidados'
export class ConvidadosController {                              // Exporta ConvidadosController
  constructor(private readonly service: ConvidadosService) {}    // Injeta o ConvidadosService

  // Slide 8 (Topo): Valor FIXO usando o decorator @Header('Cache-Control', 'max-age=60')
  @Get()                                                         // Atende GET http://localhost:3000/convidados
  @Header('Cache-Control', 'max-age=60')                         // Cola o header fixo 'Cache-Control: max-age=60' (guarda por 60 s)
  listar() {                                                     // Método listar()
    return this.service.findAll();                               // Devolve a lista de convidados
  }                                                              // Fecha listar()

  // Slide 8 (Baixo): Valor CALCULADO usando @Res({ passthrough: true }) e res.setHeader()
  @Get('com-total')                                              // Atende GET http://localhost:3000/convidados/com-total
  listarComTotal(@Res({ passthrough: true }) res: Response) {    // passthrough: true deixa mexer no res e ainda usar o return!
    const lista = this.service.findAll();                        // Busca a lista de convidados
    res.setHeader('X-Total-Count', lista.length);                // Cola o header calculado 'X-Total-Count' com o total da lista (2)
    return lista;                                                // O return continua valendo graças ao passthrough: true!
  }                                                              // Fecha listarComTotal()
}                                                                // Fecha ConvidadosController
