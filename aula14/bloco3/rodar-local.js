// Bloco 3 - rodar-local.js: Executor local em Node.js puro para testar as funções Serverless e Edge na porta 3001
import http from 'node:http';                                    // Módulo nativo HTTP do Node.js
import livroDoDia from './api/livro-do-dia.js';                  // Importa a função Serverless do Slide 7
import olaEdge from './api/ola-edge.js';                         // Importa a função Edge do Slide 8

const PORTA = 3001;                                              // Porta 3001 para rodar junto com o NestJS (porta 3000)

const server = http.createServer(async (req, res) => {           // Simula a plataforma recebendo requisições HTTP
  const url = new URL(req.url, `http://localhost:${PORTA}`);     // Extrai o caminho (pathname) da requisição

  // Adiciona os métodos res.status(codigo) e res.json(dados) usados no padrão Vercel Serverless:
  res.status = (codigo) => {                                     // Define o Status Code e permite encadeamento
    res.statusCode = codigo;
    return res;
  };
  res.json = (dados) => {                                        // Serializa para JSON UTF-8 e encerra a resposta
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(dados));
  };

  // Rota 1 (Slide 7): GET /api/livro-do-dia (Serverless estilo Node.js)
  if (url.pathname === '/api/livro-do-dia') {
    return livroDoDia(req, res);                                 // Executa a função Serverless
  }

  // Rota 2 (Slide 8): GET /api/ola-edge (Edge Runtime usando Web Request e Web Response)
  if (url.pathname === '/api/ola-edge') {
    const webRequest = new Request(url, {                        // Converte a requisição para o padrão Web Request
      method: req.method,
      headers: req.headers,
    });
    const webResponse = await olaEdge(webRequest);               // Executa a função Edge
    res.statusCode = webResponse.status;                         // Copia o Status Code devolvido
    webResponse.headers.forEach((v, k) => res.setHeader(k, v));  // Copia os Headers devolvidos
    return res.end(await webResponse.text());                    // Envia o texto da resposta
  }

  res.status(404).json({ erro: 'Rota não encontrada', rotas: ['/api/livro-do-dia', '/api/ola-edge'] });
});

server.listen(PORTA, () => {                                     // Inicia o simulador local na porta 3001
  console.log(`⚡ Simulador Serverless/Edge rodando em http://localhost:${PORTA}`);
  console.log(`   -> GET http://localhost:${PORTA}/api/livro-do-dia`);
  console.log(`   -> GET http://localhost:${PORTA}/api/ola-edge`);
});
