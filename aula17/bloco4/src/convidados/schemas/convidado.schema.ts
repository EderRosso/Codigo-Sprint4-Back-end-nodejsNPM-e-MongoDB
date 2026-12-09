// Checkpoint 1 (Critério 4) - src/convidados/schemas/convidado.schema.ts: Schemas Zod para POST, PUT e PATCH
import { z } from 'zod';

export const convidadoSchema = z.object({
  nome: z.string().min(3, 'mínimo 3 letras'),
  idade: z.number().int('deve ser inteiro').min(0, 'mínimo 0').max(120, 'máximo 120'),
  email: z.string().email('e-mail inválido'),
  telefone: z.string().optional(),
});

export const updateConvidadoSchema = convidadoSchema.partial();

export type CreateConvidadoDto = z.infer<typeof convidadoSchema>;
export type UpdateConvidadoDto = z.infer<typeof updateConvidadoSchema>;
