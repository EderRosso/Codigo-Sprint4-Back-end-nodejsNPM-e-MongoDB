// Slide 12 (Desafio Extra - Item 3) - GABARITO: Testando usuário SOMENTE LEITURA (read) no Atlas!
// Como rodar: node --env-file=.env testar-somente-leitura.js
import { MongoClient } from 'mongodb';                           // Importa o MongoClient

const uri = process.env.MONGODB_URI_READONLY;                    // Lê a URI do 2º usuário (papel 'read' no Atlas)
if (!uri) {
  console.error('❌ Defina MONGODB_URI_READONLY no seu .env com um usuário de papel "read" no Atlas!');
  process.exit(1);
}

const cliente = new MongoClient(uri);                            // Conecta usando o usuário somente leitura
await cliente.connect();
console.log('✅ Conectado com o usuário SOMENTE LEITURA (read)');

const produtos = cliente.db().collection('produtos');

// 1. A leitura funciona normalmente:
const total = await produtos.countDocuments();
console.log('📖 Leitura liberada! Total de produtos:', total);

// 2. A escrita (insertOne) é barrada pelo MongoDB Atlas (Privilégio Mínimo!):
try {
  await produtos.insertOne({ nome: 'Teste Não Autorizado', preco: 1 });
} catch (erro) {
  console.log('\n🛡️  MongoDB Atlas bloqueou a inserção como esperado:');
  // Saída esperada (Slide 12): MongoServerError: user is not allowed to do action [insert]
  console.log(`${erro.name}: ${erro.message}`);
} finally {
  await cliente.close();                                         // Fecha a conexão mesmo após o erro
}
