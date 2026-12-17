// Bloco 3 - src/usuarios/schemas/usuario-zod.schema.ts: Validação Zod de cadastro de usuário
import { z } from 'zod';

export const createUsuarioSchema = z.object({
  nome: z.string().trim().min(2, 'Nome precisa ter pelo menos 2 letras'),
  email: z.string().trim().email('Informe um e-mail válido'),
  senha: z.string().min(6, 'Senha precisa ter pelo menos 6 caracteres'),
});

export type CreateUsuarioDto = z.infer<typeof createUsuarioSchema>;
