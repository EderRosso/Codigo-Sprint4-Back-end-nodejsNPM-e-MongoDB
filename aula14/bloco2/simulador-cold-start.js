// Slide 6 (Bloco 2) - simulador-cold-start.js: Demonstra ao vivo no terminal o Cold Start (~920ms) vs Warm (~20ms)
// Como rodar: node simulador-cold-start.js

const esperar = (ms) => new Promise((resolve) => setTimeout(resolve, ms)); // Função auxiliar para simular tempo em ms

let ambienteQuente = false;                                      // Começa desligado ("frio"), como uma função Serverless parada!

async function chamarFuncaoServerless(numeroChamada) {           // Simula uma requisição chegando na função Serverless
  const inicio = Date.now();                                     // Inicia o cronômetro do TTFB
  console.log(`\n--- ${numeroChamada}ª requisição (${ambienteQuente ? 'QUENTE / Warm' : 'FRIA / Cold Start'}) ---`);

  if (!ambienteQuente) {                                         // Se o ambiente estava desligado (1ª chamada):
    process.stdout.write('  ligar ambiente ....... ');           // 1º passo do Cold Start: subir o container/runtime
    await esperar(600);                                          // Simula 600 ms para ligar o ambiente
    console.log('600 ms');

    process.stdout.write('  carregar código ...... ');           // 2º passo do Cold Start: importar o código e dependências
    await esperar(300);                                          // Simula 300 ms para carregar o código
    console.log('300 ms');

    ambienteQuente = true;                                       // Agora o ambiente fica "quente" na memória para as próximas chamadas!
  }

  process.stdout.write('  executar ............. ');             // Execução real da nossa lógica (igual nas chamadas frias e quentes)
  await esperar(20);                                             // Simula 20 ms executando a função
  console.log('20 ms');

  const total = Date.now() - inicio;                             // Calcula o tempo total gasto pela requisição
  console.log(`  ≈ ${total} ms (TTFB total)`);                   // Mostra o total no terminal (Slide 6: ~920ms vs ~20ms!)
}

async function executarDemonstracao() {                          // Dispara 3 requisições em sequência para a turma comparar
  console.log('🧊 Simulando o Cold Start do Slide 6...');
  await chamarFuncaoServerless(1);                               // 1ª chamada: FRIA (Cold Start ~920 ms)
  await chamarFuncaoServerless(2);                               // 2ª chamada: QUENTE (Warm ~20 ms)
  await chamarFuncaoServerless(3);                               // 3ª chamada: QUENTE (Warm ~20 ms)
  console.log('\n✅ Viu a diferença? Na 1ª chamada a função "acorda"; nas seguintes responde na hora!');
}

executarDemonstracao();                                          // Inicia a simulação
