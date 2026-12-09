// Slides 6 e 8 (Bloco 2) - testar-schema.mjs: Testando o schema do Zod sozinho com safeParse()!
// Como rodar: node testar-schema.mjs
import { z } from 'zod';                                         // Importa o construtor 'z' do Zod

// Slide 6: Primeiro schema com z.object()
const convidadoSchema = z.object({                               // Define todas as regras de um convidado:
  nome: z.string().min(3, 'mínimo 3 letras'),                    // Texto obrigatório com mínimo de 3 caracteres
  idade: z.number().int().min(0).max(120),                       // Número inteiro entre 0 e 120
  email: z.string().email('e-mail inválido'),                    // Texto no formato de e-mail válido
  telefone: z.string().optional(),                               // Campo opcional (pode faltar sem gerar erro!)
});

// 1º TESTE (Slide 8): Objeto com vários erros ao mesmo tempo -> safeParse devolve TODOS de uma vez!
console.log('=== TESTE 1: Dados inválidos (Slide 8) ===');
const rInvalido = convidadoSchema.safeParse({
  nome: 'Al',                                                    // Erro 1: menos de 3 letras
  idade: 'abc',                                                  // Erro 2: texto em vez de número
  // Erro 3: faltou o campo 'email'!
});

console.log('r.success:', rInvalido.success);                    // false
if (!rInvalido.success) {
  console.log('r.error.issues:');
  for (const issue of rInvalido.error.issues) {                  // Percorre todos os problemas encontrados
    console.log(`  - path: [${issue.path.join('.')}] | code: ${issue.code} | message: ${issue.message}`);
  }
}

// 2º TESTE: Objeto 100% válido (repare que 'telefone' não foi enviado e passou por ser .optional()!)
console.log('\n=== TESTE 2: Dados válidos ===');
const rValido = convidadoSchema.safeParse({
  nome: 'Ana Silva',
  idade: 28,
  email: 'ana@email.com',
});

console.log('r.success:', rValido.success);                      // true
if (rValido.success) {
  console.log('r.data (limpo):', rValido.data);
}
