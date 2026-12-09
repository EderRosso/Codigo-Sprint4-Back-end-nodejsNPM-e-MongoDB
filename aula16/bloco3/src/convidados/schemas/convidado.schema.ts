// Slides 6 e 10 (Bloco 3) - src/convidados/schemas/convidado.schema.ts: Schema do Zod + inferência de tipos
import { z } from 'zod';                                         // Importa o construtor 'z' do Zod

export const convidadoSchema = z.object({                        // Define as regras de validação de um convidado:
  nome: z.string().min(3, 'mínimo 3 letras'),                    // Mínimo 3 letras
  idade: z.number().int().min(0).max(120),                       // Inteiro entre 0 e 120
  email: z.string().email('e-mail inválido'),                    // E-mail válido
  telefone: z.string().optional(),                               // Opcional (pode faltar)
});

// Slide 10: .partial() deixa todos os campos opcionais -> ideal para rotas PATCH!
export const updateConvidadoSchema = convidadoSchema.partial();

// Os tipos TypeScript são gerados direto do schema com z.infer:
export type CreateConvidadoDto = z.infer<typeof convidadoSchema>;
export type UpdateConvidadoDto = z.infer<typeof updateConvidadoSchema>;
