// Slides 4 e 7 (Bloco 2) - src/produtos/schemas/produto-zod.schema.ts: Validação de entrada com Zod + DTO inferido
import { z } from 'zod';                                         // Biblioteca Zod para validar o JSON da requisição

// Regras de entrada que rodam ANTES do Service (Etapa 2 da jornada do POST):
export const produtoSchema = z.object({
  nome: z.string().trim().min(2, 'Nome precisa ter pelo menos 2 letras'),
  preco: z.number().min(0, 'Preço não pode ser negativo'),
  categoria: z.enum(['Eletrônicos', 'Ferramentas', 'EPI']),
  estoque: z.number().int('Estoque deve ser inteiro').min(0, 'Estoque não pode ser negativo').optional(),
  ativo: z.boolean().optional(),
  codigo: z.string().trim().min(3, 'Código precisa ter pelo menos 3 caracteres'),
});

// z.infer cria automaticamente o tipo TypeScript a partir do schema (sem precisar duplicar interface!):
export type CreateProdutoDto = z.infer<typeof produtoSchema>;
