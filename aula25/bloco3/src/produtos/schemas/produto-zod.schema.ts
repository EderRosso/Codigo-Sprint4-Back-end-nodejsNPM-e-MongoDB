// Slide 8 (Bloco 3) - src/produtos/schemas/produto-zod.schema.ts: Validação de fabricante com regex 24 hexadecimais
import { z } from 'zod';

const objectIdSchema = z
  .string()
  .regex(/^[a-f0-9]{24}$/i, 'ID de fabricante inválido (deve ter 24 caracteres hexadecimais)');

export const produtoSchema = z.object({
  nome: z.string().trim().min(2, 'Nome precisa ter pelo menos 2 letras'),
  preco: z.number().min(0, 'Preço não pode ser negativo'),
  categoria: z.enum(['Eletrônicos', 'Ferramentas', 'EPI']),
  estoque: z.number().int('Estoque deve ser inteiro').min(0).optional(),
  ativo: z.boolean().optional(),
  codigo: z.string().trim().min(3, 'Código precisa ter pelo menos 3 caracteres'),
  garantia: z
    .object({
      meses: z.number().int().min(1),
      tipo: z.string().trim().min(2),
    })
    .optional(),
  fabricante: objectIdSchema.optional(),
});

export type CreateProdutoDto = z.infer<typeof produtoSchema>;

export const updateProdutoSchema = produtoSchema
  .partial()
  .omit({ codigo: true });

export type UpdateProdutoDto = z.infer<typeof updateProdutoSchema>;
