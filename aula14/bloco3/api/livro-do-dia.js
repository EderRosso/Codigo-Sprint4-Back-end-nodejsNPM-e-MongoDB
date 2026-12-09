// Slide 7 (Bloco 3) - api/livro-do-dia.js: Função Serverless estilo Vercel (um arquivo = uma rota!)
const livros = ['Dom Casmurro', 'O Cortiço', 'Vidas Secas'];     // Acervo simples de livros clássicos

// Sem NestJS e sem app.listen(): exportamos apenas a função handler(req, res)
export default function handler(req, res) {                      // A plataforma chama esta função sob demanda quando chega um pedido
  const hoje = new Date().getDate();                             // Obtém o dia do mês atual (1 a 31)
  const livro = livros[hoje % livros.length];                    // Escolhe o livro usando o resto da divisão (%) pelo tamanho da lista
  res.status(200).json({ livro, dia: hoje });                    // Responde 200 OK com o JSON { livro, dia }
}                                                                // Fecha handler()
