// Slide 13 (Bloco 4) - GABARITO DESAFIO EXTRA: Headers X-Total-Count e Location na API de Convidados
import {
  Controller,
  Get,
  Post,
  Param,
  Body,
  Header,
  Res,
  ParseIntPipe,
} from '@nestjs/common';                                         // Importa decorators, @Header, @Res e ParseIntPipe
import type { Response } from 'express';                         // Slide 11: Importa o tipo Response do Express
import { ConvidadosService } from './convidados.service.js';     // Importa ConvidadosService
import { CreateConvidadoDto } from './dto/create-convidado.dto.js';

@Controller('convidados')                                        // Define o prefixo '/convidados'
export class ConvidadosController {                              // Exporta ConvidadosController
  constructor(private readonly service: ConvidadosService) {}    // Injeta o ConvidadosService

  // Slide 13 (Item 1): GET /convidados devolve o header X-Total-Count com o total de convidados!
  @Get()                                                         // Atende GET http://localhost:3000/convidados
  @Header('Cache-Control', 'max-age=60')                         // Slide 8: Header fixo de cache por 60 segundos
  listar(@Res({ passthrough: true }) res: Response) {            // passthrough: true permite definir header dinâmico e usar return
    const lista = this.service.findAll();                        // Busca a lista de convidados
    res.setHeader('X-Total-Count', lista.length);                // Define o header 'X-Total-Count' com o total de convidados
    return lista;                                                // Devolve a lista em JSON com Status 200 OK
  }                                                              // Fecha listar()

  // GET /convidados/:id -> Busca o convidado apontado pelo header Location
  @Get(':id')                                                    // Atende GET http://localhost:3000/convidados/:id
  buscar(@Param('id', ParseIntPipe) id: number) {                // Valida e converte :id com ParseIntPipe
    return this.service.findOne(id);                             // Devolve o convidado encontrado
  }                                                              // Fecha buscar()

  // Slide 13 (Item 2): POST /convidados devolve o header Location: /convidados/<id novo>
  @Post()                                                        // Atende POST http://localhost:3000/convidados
  criar(
    @Body() dados: CreateConvidadoDto,                           // Recebe os dados do novo convidado no Body
    @Res({ passthrough: true }) res: Response,                   // Injeta o Response com passthrough: true
  ) {
    const novo = this.service.create(dados);                     // Cria o convidado (ex: id 3)
    res.setHeader('Location', `/convidados/${novo.id}`);         // Cola o header 'Location: /convidados/3' na resposta!
    return novo;                                                 // Devolve o convidado criado com Status 201 Created!
  }                                                              // Fecha criar()
}                                                                // Fecha ConvidadosController
