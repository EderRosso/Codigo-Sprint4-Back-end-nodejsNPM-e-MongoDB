// Slide 6 (Bloco 2) - src/produtos/schemas/produto-zod.schema.ts: produtoSchema + updateProdutoSchema (.partial().omit())
import { z } from 'zod';

// Schema completo usado na criação (POST /produtos)
export const produtoSchema = z.object({
  nome: z.string().trim().min(2, 'Nome precisa ter pelo menos 2 letras'),
  preco: z.number().min(0, 'Preço não pode ser negativo'),
  categoria: z.enum(['Eletrônicos', 'Ferramentas', 'EPI']),
  estoque: z.number().int('Estoque deve ser inteiro').min(0).optional(),
  ativo: z.boolean().optional(),
  codigo: z.string().trim().min(3, 'Código precisa ter pelo menos 3 caracteres'),
});

export type CreateProdutoDto = z.infer<typeof produtoSchema>;

// Slide 6: Só o que PODE ser editado no PATCH /produtos/:id!
// 1. .partial() -> torna todos os campos opcionais (o cliente pode mandar só { "preco": 49.9 })
// 2. .omit({ codigo: true }) -> proíbe alterar o código de referência do produto
// 3. Por padrão, o Zod remove qualquer campo fora do schema (_id, createdAt, __v)!
export const updateProdutoSchema = produtoSchema
  .partial()
  .omit({ codigo: true });

export type UpdateProdutoDto = z.infer<typeof updateProdutoSchema>;
