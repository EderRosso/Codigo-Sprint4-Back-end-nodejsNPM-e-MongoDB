// Slide 7 e Slide 12 (Passo 1) - api/livro-do-dia.js: Função Serverless estilo Vercel
const livros = ['Dom Casmurro', 'O Cortiço', 'Vidas Secas'];     // Lista de livros clássicos

// Um arquivo dentro de api/ vira automaticamente a rota /api/livro-do-dia na Vercel:
export default function handler(req, res) {                      // Função executada sob demanda pela nuvem
  const hoje = new Date().getDate();                             // Pega o dia atual do mês (1 a 31)
  const livro = livros[hoje % livros.length];                    // Alterna o livro de acordo com o dia do mês
  res.status(200).json({ livro, dia: hoje });                    // Devolve Status 200 OK e JSON { livro, dia }
}                                                                // Fecha handler()
