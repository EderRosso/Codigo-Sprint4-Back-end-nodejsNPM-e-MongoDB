// Slide 9 (Bloco 3) - src/produtos/produtos.controller.ts: GET /produtos lendo do MongoDB via ProdutosService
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
