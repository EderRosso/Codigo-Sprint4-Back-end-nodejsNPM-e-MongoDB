// Slide 11 (Passo 4) - src/produtos/produtos.controller.ts: GET /produtos lendo da coleção 'produtos' no MongoDB Atlas
import { Controller, Get } from '@nestjs/common';
import { ProdutosService } from './produtos.service.js';

@Controller('produtos')
export class ProdutosController {
  constructor(private readonly service: ProdutosService) {}

  @Get()                                                         // GET http://localhost:3000/produtos
  listar() {
    return this.service.listar();
  }
}
