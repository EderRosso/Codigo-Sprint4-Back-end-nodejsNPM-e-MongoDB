// Slides 11 e 12 (Bloco 4) - src/usuarios/schemas/usuario-zod.schema.ts: Schemas Zod para cadastro, conferir senha e editar nome
import { z } from 'zod';

export const createUsuarioSchema = z.object({
  nome: z.string().trim().min(2, 'Nome precisa ter pelo menos 2 letras'),
  email: z.string().trim().email('Informe um e-mail válido'),
  senha: z.string().min(6, 'Senha precisa ter pelo menos 6 caracteres'),
});

export type CreateUsuarioDto = z.infer<typeof createUsuarioSchema>;

// Slide 12 (Desafio Extra - Item 1): Schema para POST /usuarios/conferir
export const conferirSenhaSchema = z.object({
  email: z.string().trim().email('Informe um e-mail válido'),
  senha: z.string().min(1, 'Informe a senha'),
});

export type ConferirSenhaDto = z.infer<typeof conferirSenhaSchema>;

// Slide 12 (Desafio Extra - Item 3): Schema para trocar só o nome e provar o isModified('senha')!
export const atualizarNomeSchema = z.object({
  nome: z.string().trim().min(2, 'Nome precisa ter pelo menos 2 letras'),
});

export type AtualizarNomeDto = z.infer<typeof atualizarNomeSchema>;
