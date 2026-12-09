// Slides 6 e 8 (Bloco 3) - src/produtos/produtos.controller.ts: Exceções 400/404 + Logger escondendo erro técnico (500)
import {
  Controller,
  Get,
  Param,
  Logger,
  BadRequestException,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';                                           // Importa Logger e as exceções 400, 404 e 500

@Controller('produtos')                                          // Define o prefixo '/produtos'
export class ProdutosController {                                // Exporta ProdutosController
  // Slide 8: Logger do NestJS para registrar falhas técnicas apenas para a equipe no terminal
  private readonly logger = new Logger(ProdutosController.name);

  private produtos = [                                           // Array com 3 produtos na memória:
    { id: 1, nome: 'Notebook Gamer', preco: 4500 },
    { id: 2, nome: 'Mouse Sem Fio', preco: 120 },
    { id: 3, nome: 'Teclado Mecânico', preco: 350 },
  ];

  @Get()                                                         // GET /produtos -> Lista os 3 produtos
  listar() {
    return this.produtos;
  }

  @Get(':id')                                                    // Slide 6: GET /produtos/:id -> 400 ou 404
  buscar(@Param('id') id: string) {
    const num = Number(id);                                      // Converte para número
    if (!Number.isInteger(num)) {                                // Se não for inteiro -> 400 Bad Request
      throw new BadRequestException('O ID fornecido deve ser do tipo inteiro');
    }
    const produto = this.produtos.find((p) => p.id === num);     // Procura na lista
    if (!produto) {                                              // Se não existir -> 404 Not Found
      throw new NotFoundException(`Produto ${num} não encontrado`);
    }
    return produto;                                              // Encontrou -> 200 OK
  }

  // Slide 8: GET /produtos/:id/frete -> Esconde erro técnico do cliente e grava o stack no Logger!
  @Get(':id/frete')                                              // Ex: GET /produtos/3/frete dispara a simulação de erro 500
  frete(@Param('id') id: string) {
    const produto = this.buscar(id);                             // Valida 400 e 404 primeiro
    try {
      return this.calcularFrete(produto.id);                     // Chama a simulação do serviço de frete
    } catch (erro) {                                             // Se der erro técnico interno:
      const stack = erro instanceof Error ? erro.stack : String(erro);
      this.logger.error('Falha no frete', stack);                // Equipe técnica vê o stack completo no terminal!
      throw new InternalServerErrorException(                    // Cliente recebe apenas mensagem clara e segura (500)!
        'Não foi possível calcular o frete. Tente novamente.',
      );
    }
  }

  private calcularFrete(id: number) {                            // Simula falha de serviço externo para o produto 3
    if (id === 3) {
      throw new Error('ECONNREFUSED correios-interno.local:5432 (senha_api=segredo123)');
    }
    return { produtoId: id, frete: 25.0, prazoDias: 3 };
  }
}                                                                // Fecha ProdutosController
