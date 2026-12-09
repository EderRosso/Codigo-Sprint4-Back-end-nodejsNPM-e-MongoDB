// Slides 6 e 7 (Bloco 2) - src/produtos/produtos.controller.ts: Lançando BadRequestException (400) e NotFoundException (404)
import {
  Controller,
  Get,
  Param,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';                                           // Importa as exceções 400 e 404 do NestJS

@Controller('produtos')                                          // Define o prefixo '/produtos'
export class ProdutosController {                                // Exporta a classe ProdutosController
  private produtos = [                                           // Array com 3 produtos na memória:
    { id: 1, nome: 'Notebook Gamer', preco: 4500 },
    { id: 2, nome: 'Mouse Sem Fio', preco: 120 },
    { id: 3, nome: 'Teclado Mecânico', preco: 350 },
  ];                                                             // Fecha o array de produtos

  @Get()                                                         // GET /produtos -> Lista os 3 produtos (Status 200 OK)
  listar() {
    return this.produtos;
  }

  // Slide 6: GET /produtos/:id -> 400 se não for inteiro, 404 se não existir (sempre com THROW, nunca return!)
  @Get(':id')                                                    // Atende GET http://localhost:3000/produtos/:id
  buscar(@Param('id') id: string) {                              // Captura :id como texto da URL
    const num = Number(id);                                      // Tenta converter o texto para número
    if (!Number.isInteger(num)) {                                // Se não for um número inteiro (ex: 'abc' ou '1.5')...
      throw new BadRequestException(                             // ...interrompe o método lançando 400 Bad Request!
        'O ID fornecido deve ser do tipo inteiro',
      );
    }                                                            // Fecha o if do 400

    const produto = this.produtos.find((p) => p.id === num);     // Procura o produto pelo ID inteiro
    if (!produto) {                                              // Se o produto não existir na lista (ex: /produtos/99)...
      throw new NotFoundException(                               // ...interrompe o método lançando 404 Not Found!
        `Produto ${num} não encontrado`,
      );
    }                                                            // Fecha o if do 404

    return produto;                                              // Se encontrou (ex: /produtos/1), devolve Status 200 OK!
  }                                                              // Fecha buscar()
}                                                                // Fecha ProdutosController
