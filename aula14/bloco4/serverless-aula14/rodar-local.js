// Slide 12 (Passo 2) - rodar-local.js: Executor local para rodar funções Serverless e Edge na porta 3001
import http from 'node:http';                                    // Módulo nativo HTTP do Node.js (zero dependências!)
import livroDoDia from './api/livro-do-dia.js';                  // Função Serverless (Slide 7 e 12)
import olaEdge from './api/ola-edge.js';                         // Função Edge de país (Slide 8)
import livroDoDiaEdge from './api/livro-do-dia-edge.js';         // Função Edge do Livro do Dia (Slide 13 - Desafio Extra)

const PORTA = 3001;                                              // Porta 3001 para rodar junto com o NestJS (porta 3000)

// Função auxiliar que converte (req, res) do Node para Web Request / Response e executa uma função Edge:
async function executarFuncaoEdge(funcaoEdge, url, req, res) {
  const webRequest = new Request(url, {                          // Cria o objeto Request padrão da Web Fetch API
    method: req.method,
    headers: req.headers,
  });
  const webResponse = await funcaoEdge(webRequest);              // Executa a função Edge e aguarda o Web Response
  res.statusCode = webResponse.status;                           // Repassa o status HTTP (ex: 200)
  webResponse.headers.forEach((v, k) => res.setHeader(k, v));    // Repassa todos os headers (ex: Content-Type: application/json)
  return res.end(await webResponse.text());                      // Escreve o corpo e finaliza a resposta
}

const server = http.createServer(async (req, res) => {           // Cria o servidor HTTP local simulando a Vercel
  const url = new URL(req.url, `http://localhost:${PORTA}`);     // Analisa a URL recebida

  // Adiciona os atalhos res.status() e res.json() do padrão Serverless da Vercel:
  res.status = (codigo) => {                                     // Permite escrever res.status(200).json(...)
    res.statusCode = codigo;
    return res;
  };
  res.json = (dados) => {                                        // Serializa objeto para JSON UTF-8
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(dados));
  };

  // 1. Serverless (Slide 7 e 12): GET /api/livro-do-dia
  if (url.pathname === '/api/livro-do-dia') {
    return livroDoDia(req, res);
  }

  // 2. Edge (Slide 8): GET /api/ola-edge
  if (url.pathname === '/api/ola-edge') {
    return executarFuncaoEdge(olaEdge, url, req, res);
  }

  // 3. Edge (Slide 13 - Desafio Extra): GET /api/livro-do-dia-edge
  if (url.pathname === '/api/livro-do-dia-edge') {
    return executarFuncaoEdge(livroDoDiaEdge, url, req, res);
  }

  // Rota não encontrada -> 404 JSON listando as funções disponíveis:
  res.status(404).json({
    erro: 'Função não encontrada',
    rotasDisponiveis: ['/api/livro-do-dia', '/api/ola-edge', '/api/livro-do-dia-edge'],
  });
});

server.listen(PORTA, () => {                                     // Liga o executor local na porta 3001
  console.log(`⚡ serverless-aula14 rodando localmente em http://localhost:${PORTA}`);
  console.log(`   -> Serverless: http://localhost:${PORTA}/api/livro-do-dia`);
  console.log(`   -> Edge País:  http://localhost:${PORTA}/api/ola-edge`);
  console.log(`   -> Edge Livro: http://localhost:${PORTA}/api/livro-do-dia-edge`);
});
