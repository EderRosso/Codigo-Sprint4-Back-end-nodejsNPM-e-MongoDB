// Bloco 3 - src/produtos/schemas/produto-zod.schema.ts: Validação Zod para cadastro unitário ou em lote
import { z } from 'zod';

export const produtoSchema = z.object({
  nome: z.string().trim().min(2, 'Nome precisa ter pelo menos 2 letras'),
  preco: z.number().min(0, 'Preço não pode ser negativo'),
  categoria: z.enum(['Eletrônicos', 'Ferramentas', 'EPI']),
  estoque: z.number().int('Estoque deve ser inteiro').min(0).optional(),
  ativo: z.boolean().optional(),
  codigo: z.string().trim().min(3, 'Código precisa ter pelo menos 3 caracteres'),
});

export type CreateProdutoDto = z.infer<typeof produtoSchema>;

export const loteProdutosSchema = z
  .array(produtoSchema)
  .min(1, 'Envie pelo menos 1 produto no lote');
