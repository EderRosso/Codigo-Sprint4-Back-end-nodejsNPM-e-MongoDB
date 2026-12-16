// Bloco 2 - src/fabricantes/schemas/fabricante-zod.schema.ts: Validação Zod para cadastro de fabricante
import { z } from 'zod';

export const fabricanteSchema = z.object({
  nome: z.string().trim().min(2, 'Nome do fabricante precisa ter pelo menos 2 letras'),
  pais: z.string().trim().min(2, 'País precisa ter pelo menos 2 letras').optional(),
  site: z.string().trim().url('Site deve ser uma URL válida (ex.: https://...)').optional(),
});

export type CreateFabricanteDto = z.infer<typeof fabricanteSchema>;
