// Slide 11 (Questão 20) - src/pedidos/schemas/pedido-zod.schema.ts: Validação Zod para criação de pedido
import { z } from 'zod';

export const createPedidoSchema = z.object({
  cliente: z.string().trim().min(2, 'Nome do cliente precisa ter pelo menos 2 letras'),
  valor: z.number().min(0, 'Valor não pode ser negativo'),
});

export type CreatePedidoDto = z.infer<typeof createPedidoSchema>;
