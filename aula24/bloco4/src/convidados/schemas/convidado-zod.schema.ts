// Slide 12 (Desafio Extra - Item 3) - src/convidados/schemas/convidado-zod.schema.ts: Validação Zod de Convidado
import { z } from 'zod';

export const convidadoSchema = z.object({
  nome: z.string().trim().min(2, 'Nome precisa ter pelo menos 2 letras'),
  email: z.string().trim().email('Informe um e-mail válido'),
  empresa: z.string().trim().min(2, 'Empresa precisa ter pelo menos 2 letras').optional(),
});

export type CreateConvidadoDto = z.infer<typeof convidadoSchema>;
