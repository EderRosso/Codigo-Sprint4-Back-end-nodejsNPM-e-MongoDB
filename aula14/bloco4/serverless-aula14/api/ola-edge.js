// Slide 8 - api/ola-edge.js: Função Edge Runtime que identifica o país do visitante na borda
export const config = {                                          // Declara o runtime desta função
  runtime: 'edge',                                               // Roda no Edge Runtime (pertinho do usuário, sem cold start!)
};                                                               // Fecha config

export default function handler(req) {                           // Recebe Web Request padrão (Fetch API)
  const pais = req.headers.get('x-vercel-ip-country') ?? '??';   // Lê o header de país da Vercel (ou '??' no ambiente local)
  return Response.json({ ola: pais });                           // Devolve Web Response JSON
}                                                                // Fecha handler()
