// Slide 8 (Bloco 3) - api/ola-edge.js: Função Edge Runtime (roda na borda, perto do usuário, usando Web APIs!)
export const config = {                                          // Configuração especial reconhecida pela Vercel
  runtime: 'edge',                                               // Define que esta função roda no Edge Runtime (ultra-rápido, sem fs!)
};                                                               // Fecha config

// No Edge Runtime usamos Web Request e Web Response (padrão Fetch API) em vez de (req, res) do Express:
export default function handler(req) {                           // Recebe o objeto Request padrão da Web
  const pais = req.headers.get('x-vercel-ip-country') ?? '??';   // Lê o header de país injetado pela borda (ou '??' localmente)
  return Response.json({ ola: pais });                           // Devolve a resposta JSON com a API nativa Response.json()
}                                                                // Fecha handler()
