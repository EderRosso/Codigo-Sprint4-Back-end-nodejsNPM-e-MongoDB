// Slide 10 (Bloco 3) - src/produtos/produtos.controller.ts: Rota GET /produtos consultando o MongoDB Atlas
import { Controller, Get } from '@nestjs/common';
import { ProdutosService } from './produtos.service.js';

@Controller('produtos')
export class ProdutosController {
  constructor(private readonly service: ProdutosService) {}

  @Get()                                                         // GET http://localhost:3000/produtos
  listar() {
    return this.service.listar();                                // Devolve 200 OK com os documentos reais (incluindo "_id")
  }
}
