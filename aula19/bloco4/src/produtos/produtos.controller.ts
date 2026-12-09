// Slide 10 (Bloco 4) - src/produtos/produtos.controller.ts: Rota GET /produtos devolvendo documentos reais do Atlas
import { Controller, Get } from '@nestjs/common';
import { ProdutosService } from './produtos.service.js';

@Controller('produtos')
export class ProdutosController {
  constructor(private readonly service: ProdutosService) {}

  @Get()
  listar() {
    return this.service.listar();
  }
}
