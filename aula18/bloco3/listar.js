// Slide 9 (Bloco 3) - listar.js: Conectando ao MongoDB Atlas com a URI guardada no .env
// Como rodar: node --env-file=.env listar.js
import { MongoClient } from 'mongodb';                           // Importa o cliente oficial do driver MongoDB

// Proteção didática (Slide 10 - Linha 3): avisa claramente se faltou --env-file=.env
if (!process.env.MONGODB_URI) {
  console.error('❌ MONGODB_URI is undefined! Rode com: node --env-file=.env listar.js');
  process.exit(1);
}

const cliente = new MongoClient(process.env.MONGODB_URI);        // Cria a instância do cliente apontando para o cluster no Atlas

await cliente.connect();                                         // Conecta ao MongoDB Atlas (Top-Level await habilitado pelo "type": "module")
console.log('✅ Conectado ao MongoDB');                           // Exibe confirmação no terminal

const produtos = cliente.db().collection('produtos');            // Abre o banco '/loja' (definido na URI) e a coleção 'produtos'

await produtos.insertOne({                                       // Insere 1 novo documento (o MongoDB gera o _id: ObjectId automaticamente!)
  nome: 'Capacete',
  preco: 45,
});

console.log(await produtos.find().toArray());                    // Busca todos os documentos da coleção e imprime como array

await cliente.close();                                           // Fecha a conexão para encerrar o processo do Node com limpeza
