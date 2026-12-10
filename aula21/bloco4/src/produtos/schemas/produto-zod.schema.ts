// Slides 11 e 12 (Bloco 4) - src/produtos/schemas/produto-zod.schema.ts: produtoSchema + z.infer + loteProdutosSchema
import { z } from 'zod';

// Slide 11 (Passo 1): Regras de validação do Produto com Zod
export const produtoSchema = z.object({
  nome: z.string().trim().min(2, 'Nome precisa ter pelo menos 2 letras'),
  preco: z.number().min(0, 'Preço não pode ser negativo'),
  categoria: z.enum(['Eletrônicos', 'Ferramentas', 'EPI']),
  estoque: z.number().int('Estoque deve ser inteiro').min(0, 'Estoque não pode ser negativo').optional(),
  ativo: z.boolean().optional(),
  codigo: z.string().trim().min(3, 'Código precisa ter pelo menos 3 caracteres'),
});

// Slide 11 (Passo 1): Tipo TypeScript gerado automaticamente a partir do schema Zod
export type CreateProdutoDto = z.infer<typeof produtoSchema>;

// Slide 12 (Desafio Extra - Item 1): Validação de array não-vazio para POST /produtos/lote
export const loteProdutosSchema = z
  .array(produtoSchema)
  .min(1, 'Envie pelo menos 1 produto no lote');
