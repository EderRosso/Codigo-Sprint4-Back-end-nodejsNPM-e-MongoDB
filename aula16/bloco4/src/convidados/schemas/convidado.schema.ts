// Slide 6 e Slide 13 (Itens 1 e 2) - src/convidados/schemas/convidado.schema.ts
import { z } from 'zod';                                         // Importa 'z' do Zod

export const convidadoSchema = z.object({                        // Regras completas para POST e PUT:
  nome: z.string().min(3, 'mínimo 3 letras'),                    // Mínimo 3 letras
  idade: z.number().int().min(0).max(120),                       // Inteiro entre 0 e 120
  email: z.string().email('e-mail inválido'),                    // E-mail válido
  telefone: z.string().optional(),                               // Opcional (pode faltar)
});

// Slide 13 (Item 2): .partial() deixa todos os campos opcionais para o PATCH!
export const updateConvidadoSchema = convidadoSchema.partial();

// Tipos inferidos automaticamente a partir dos schemas:
export type CreateConvidadoDto = z.infer<typeof convidadoSchema>;
export type UpdateConvidadoDto = z.infer<typeof updateConvidadoSchema>;
