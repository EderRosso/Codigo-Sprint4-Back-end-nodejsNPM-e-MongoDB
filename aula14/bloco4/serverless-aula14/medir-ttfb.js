// Slide 10 e Slide 12 (Passo 3) - medir-ttfb.js: Mede o TTFB 3 vezes de cada alvo e calcula a média!
// Como rodar (com o rodar-local.js ligado na porta 3001 e, opcionalmente, o NestJS na porta 3000):
// node medir-ttfb.js

const alvos = [                                                  // Lista dos 3 alvos do Slide 12 (Passo 3):
  { nome: 'Função Local (Serverless)', url: 'http://localhost:3001/api/livro-do-dia' },
  { nome: 'API NestJS (Tradicional)',  url: 'http://localhost:3000/livros/1' },
  { nome: 'Site Externo (Vercel)',     url: 'https://vercel.com' },
];

async function medirUmaVez(url) {                                // Mede o TTFB (Time To First Byte) de 1 chamada
  const inicio = performance.now();                              // Marca o tempo com precisão sub-milissegundo
  const resposta = await fetch(url);                             // Aguarda os cabeçalhos (primeiro byte da resposta!)
  const ttfbMs = performance.now() - inicio;                     // Calcula o TTFB em milissegundos
  await resposta.arrayBuffer();                                  // Consome o corpo para encerrar a conexão com limpeza
  return { status: resposta.status, segundos: ttfbMs / 1000 };   // Converte ms para segundos (igual ao curl!)
}

async function executarMedicoes() {                              // Executa 3 medições para cada alvo da lista
  console.log('⏱️  Medindo TTFB (Time To First Byte) — 3 chamadas por alvo:\n');

  for (const alvo of alvos) {                                    // Percorre cada alvo
    const tempos = [];                                           // Guarda os 3 tempos para calcular a média
    console.log(`🔎 ${alvo.nome} (${alvo.url})`);

    for (let i = 1; i <= 3; i++) {                               // Dispara 3 requisições em sequência
      try {
        const resultado = await medirUmaVez(alvo.url);           // Executa a medição
        tempos.push(resultado.segundos);                         // Salva o tempo em segundos
        console.log(`   ${i}ª chamada: ${resultado.segundos.toFixed(4)} s (Status ${resultado.status})`);
      } catch (erro) {                                           // Se o servidor local não estiver ligado ou sem internet...
        console.log(`   ${i}ª chamada: indisponível (${erro.cause?.code ?? erro.message})`);
      }
    }

    if (tempos.length > 0) {                                     // Se houve medições válidas, calcula a média
      const media = tempos.reduce((acc, t) => acc + t, 0) / tempos.length;
      console.log(`   👉 Média TTFB: ${media.toFixed(4)} s\n`);
    } else {
      console.log('   ⚠️  Ligue o servidor correspondente antes de medir.\n');
    }
  }
}

executarMedicoes();                                              // Inicia as medições
