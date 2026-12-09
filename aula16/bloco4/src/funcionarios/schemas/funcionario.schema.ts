// Slide 12 (Passo 2) e Slide 13 (Item 3 - Senha Forte) - src/funcionarios/schemas/funcionario.schema.ts
import { z } from 'zod';                                         // Importa 'z' do Zod

export const funcionarioSchema = z.object({                      // Regras do Validador de RH:
  nome: z.string().min(3, 'mínimo 3 letras'),                    // Nome com pelo menos 3 caracteres
  email: z.string().email('e-mail inválido'),                    // E-mail válido obrigatório
  idade: z                                                       // Idade inteira entre 18 e 65 anos:
    .number()
    .int('idade deve ser um número inteiro')
    .min(18, 'mínimo 18')
    .max(65, 'máximo 65'),
  departamento: z.enum(['TI', 'RH', 'Vendas']),                  // Apenas valores permitidos da lista!
  // Slide 13 (Item 3): Senha forte com 8+ caracteres e ao menos 1 número (opcional na Atividade Principal, validada sempre que enviada!)
  senha: z
    .string()
    .min(8, 'mínimo 8 caracteres')
    .regex(/[0-9]/, 'precisa de ao menos 1 número')
    .optional(),
});

// Tipo TypeScript inferido automaticamente do schema:
export type CreateFuncionarioDto = z.infer<typeof funcionarioSchema>;
