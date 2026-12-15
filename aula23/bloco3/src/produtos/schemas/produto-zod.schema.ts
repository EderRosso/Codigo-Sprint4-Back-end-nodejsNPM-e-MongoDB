// Slides 6, 7 e 8 (Bloco 3) - src/produtos/schemas/produto-zod.schema.ts: Schemas Zod para POST/PUT, PATCH e Estoque
import { z } from 'zod';

// Schema completo: usado no POST (criação) e no PUT (substituição completa — Slide 8!)
export const produtoSchema = z.object({
  nome: z.string().trim().min(2, 'Nome precisa ter pelo menos 2 letras'),
  preco: z.number().min(0, 'Preço não pode ser negativo'),
  categoria: z.enum(['Eletrônicos', 'Ferramentas', 'EPI']),
  estoque: z.number().int('Estoque deve ser inteiro').min(0).optional(),
  ativo: z.boolean().optional(),
  codigo: z.string().trim().min(3, 'Código precisa ter pelo menos 3 caracteres'),
});

export type CreateProdutoDto = z.infer<typeof produtoSchema>;

// Schema parcial: usado no PATCH /produtos/:id (tudo opcional, sem permitir editar 'codigo')
export const updateProdutoSchema = produtoSchema
  .partial()
  .omit({ codigo: true });

export type UpdateProdutoDto = z.infer<typeof updateProdutoSchema>;

// Slide 7: Schema da movimentação de estoque com $inc (aceita positivo = entrada ou negativo = saída!)
export const movimentarEstoqueSchema = z.object({
  quantidade: z
    .number()
    .int('Quantidade deve ser um número inteiro')
    .refine((q) => q !== 0, 'Quantidade não pode ser zero'),
});

export type MovimentarEstoqueDto = z.infer<typeof movimentarEstoqueSchema>;
