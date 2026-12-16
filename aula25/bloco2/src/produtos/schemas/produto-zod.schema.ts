// Slides 5 e 8 (Bloco 2) - src/produtos/schemas/produto-zod.schema.ts: Validação de 'garantia' embutida + 'fabricante' ObjectId!
import { z } from 'zod';

// Slide 8 e 10: Regex de 24 caracteres hexadecimais -> impede 'Cast to ObjectId failed' antes de chegar ao MongoDB!
const objectIdSchema = z
  .string()
  .regex(/^[a-f0-9]{24}$/i, 'ID de fabricante deve ter 24 caracteres hexadecimais');

export const produtoSchema = z.object({
  nome: z.string().trim().min(2, 'Nome precisa ter pelo menos 2 letras'),
  preco: z.number().min(0, 'Preço não pode ser negativo'),
  categoria: z.enum(['Eletrônicos', 'Ferramentas', 'EPI']),
  estoque: z.number().int('Estoque deve ser inteiro').min(0).optional(),
  ativo: z.boolean().optional(),
  codigo: z.string().trim().min(3, 'Código precisa ter pelo menos 3 caracteres'),
  // Slide 5 (Embutido): objeto pequeno validado dentro do próprio produto
  garantia: z
    .object({
      meses: z.number().int().min(1, 'Garantia mínima é 1 mês'),
      tipo: z.string().trim().min(2, 'Informe o tipo de garantia (ex.: balcão, fábrica)'),
    })
    .optional(),
  // Slide 8 (Referência): chega como string de 24 hexadecimais e o Mongoose converte para ObjectId sozinho!
  fabricante: objectIdSchema.optional(),
});

export type CreateProdutoDto = z.infer<typeof produtoSchema>;

export const updateProdutoSchema = produtoSchema
  .partial()
  .omit({ codigo: true });

export type UpdateProdutoDto = z.infer<typeof updateProdutoSchema>;
