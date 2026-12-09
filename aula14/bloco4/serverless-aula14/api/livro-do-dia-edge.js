// Slide 13 (Desafio Extra - Item 3) - api/livro-do-dia-edge.js: Transformando o Livro do Dia em Edge Runtime!
export const config = {                                          // Configuração da Vercel para ativar o Edge Runtime
  runtime: 'edge',                                               // Roda na borda da rede global (sem cold start!)
};                                                               // Fecha config

const livros = ['Dom Casmurro', 'O Cortiço', 'Vidas Secas'];     // Lista de livros clássicos

// Diferença em relação ao api/livro-do-dia.js (Serverless comum):
// Em vez de handler(req, res) com res.status(200).json(...), no Edge usamos handler(req) e return Response.json(...)!
export default function handler(req) {                           // Recebe o Web Request padrão
  const hoje = new Date().getDate();                             // Pega o dia atual do mês (1 a 31)
  const livro = livros[hoje % livros.length];                    // Calcula o livro do dia
  const pais = req.headers.get('x-vercel-ip-country') ?? 'local'; // Aproveita o header da borda para mostrar a origem
  return Response.json({ livro, dia: hoje, runtime: 'edge', pais }); // Devolve o JSON usando a Web API padrão
}                                                                // Fecha handler()
