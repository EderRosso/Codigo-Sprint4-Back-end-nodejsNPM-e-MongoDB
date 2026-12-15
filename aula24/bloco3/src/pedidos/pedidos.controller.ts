// Slide 9 (Bloco 3) - src/pedidos/pedidos.controller.ts: Rotas simples para cadastrar pedidos citando produtos
import { Body, Controller, Get, Post } from '@nestjs/common';
import { z } from 'zod';
import { ZodValidationPipe } from '../pipes/zod-validation/zod-validation.pipe.js';
import { PedidosService } from './pedidos.service.js';

const createPedidoSchema = z.object({
  cliente: z.string().trim().min(2, 'Nome do cliente precisa ter pelo menos 2 letras'),
  itens: z
    .array(
      z.object({
        produto: z.string().trim().min(1, 'Informe o ID do produto'),
        qtd: z.number().int().min(1, 'Quantidade mínima é 1'),
      }),
    )
    .min(1, 'Envie pelo menos 1 item no pedido'),
});

type CreatePedidoDto = z.infer<typeof createPedidoSchema>;

@Controller('pedidos')
export class PedidosController {
  constructor(private readonly service: PedidosService) {}

  @Get()
  listar() {
    return this.service.listar();
  }

  @Post()
  criar(@Body(new ZodValidationPipe(createPedidoSchema)) dados: CreatePedidoDto) {
    return this.service.criar(dados);
  }
}
