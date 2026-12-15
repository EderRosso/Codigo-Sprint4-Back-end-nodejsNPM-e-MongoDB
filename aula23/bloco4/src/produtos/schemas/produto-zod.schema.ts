// Slides 10 e 11 (Bloco 4) - src/produtos/schemas/produto-zod.schema.ts: Schemas Zod para criar, atualizar, movimentar e dar baixa
import { z } from 'zod';

// Criação (POST) e substituição completa (PUT)
export const produtoSchema = z.object({
  nome: z.string().trim().min(2, 'Nome precisa ter pelo menos 2 letras'),
  preco: z.number().min(0, 'Preço não pode ser negativo'),
  categoria: z.enum(['Eletrônicos', 'Ferramentas', 'EPI']),
  estoque: z.number().int('Estoque deve ser inteiro').min(0).optional(),
  ativo: z.boolean().optional(),
  codigo: z.string().trim().min(3, 'Código precisa ter pelo menos 3 caracteres'),
});

export type CreateProdutoDto = z.infer<typeof produtoSchema>;

// Slide 10 (Passo 2): Zod do update -> partial() sem 'codigo' (e sem _id/createdAt/__v!)
export const updateProdutoSchema = produtoSchema
  .partial()
  .omit({ codigo: true });

export type UpdateProdutoDto = z.infer<typeof updateProdutoSchema>;

// Slide 10 (Passo 3): PATCH /produtos/:id/estoque -> aceita positivo (entrada) ou negativo (saída)
export const movimentarEstoqueSchema = z.object({
  quantidade: z
    .number()
    .int('Quantidade deve ser um número inteiro')
    .refine((q) => q !== 0, 'Quantidade não pode ser zero'),
});

export type MovimentarEstoqueDto = z.infer<typeof movimentarEstoqueSchema>;

// Slide 11 (Desafio Extra - Itens 1 e 2): PATCH /produtos/:id/baixa -> quantidade que sai (sempre positiva!)
export const baixaEstoqueSchema = z.object({
  quantidade: z
    .number()
    .int('Quantidade deve ser um número inteiro')
    .min(1, 'Quantidade para baixa deve ser pelo menos 1'),
});

export type BaixaEstoqueDto = z.infer<typeof baixaEstoqueSchema>;
