// Slides 8 e 12 (Bloco 4) - GABARITO ATIVIDADE: Produtos com Erros Claros (200, 400, 404 e 500 com Logger)
import {
  Controller,
  Get,
  Param,
  Logger,
  BadRequestException,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';                                           // Importa Logger e as exceções do NestJS

@Controller('produtos')                                          // Passo 1: Controller 'produtos'
export class ProdutosController {                                // Exporta ProdutosController
  private readonly logger = new Logger(ProdutosController.name); // Logger identificado com o nome do controller

  // Passo 1: Array com 3 produtos na memória
  private produtos = [
    { id: 1, nome: 'Notebook Gamer', preco: 4500 },
    { id: 2, nome: 'Mouse Sem Fio', preco: 120 },
    { id: 3, nome: 'Teclado Mecânico', preco: 350 },
  ];

  @Get()                                                         // GET /produtos -> Lista os 3 produtos
  listar() {
    return this.produtos;
  }

  // Passo 2: GET /produtos/:id -> 400 se não for inteiro, 404 se não existir
  @Get(':id')
  buscar(@Param('id') id: string) {
    const num = Number(id);                                      // Converte para número
    if (!Number.isInteger(num)) {                                // Se veio 'abc' ou '1.5' -> 400 Bad Request
      throw new BadRequestException('O ID fornecido deve ser do tipo inteiro');
    }
    const produto = this.produtos.find((p) => p.id === num);     // Busca pelo ID inteiro
    if (!produto) {                                              // Se não existir (ex: 99) -> 404 Not Found
      throw new NotFoundException(`Produto ${num} não encontrado`);
    }
    return produto;                                              // Se existir (ex: 1) -> 200 OK
  }

  // Slide 8: GET /produtos/:id/frete -> Erro técnico vai para o Logger; cliente recebe 500 seguro!
  @Get(':id/frete')
  frete(@Param('id') id: string) {
    const produto = this.buscar(id);                             // Valida 400 e 404 primeiro
    try {
      return this.calcularFrete(produto.id);                     // Chama cálculo de frete
    } catch (erro) {                                             // Em caso de falha interna:
      const stack = erro instanceof Error ? erro.stack : String(erro);
      this.logger.error('Falha no frete', stack);                // Log técnico completo no terminal
      throw new InternalServerErrorException(                    // Mensagem clara e segura para o usuário
        'Não foi possível calcular o frete. Tente novamente.',
      );
    }
  }

  private calcularFrete(id: number) {                            // Simula erro técnico interno no produto 3
    if (id === 3) {
      throw new Error('ECONNREFUSED correios-interno.local:5432 (senha_api=segredo123)');
    }
    return { produtoId: id, frete: 25.0, prazoDias: 3 };
  }
}                                                                // Fecha ProdutosController
