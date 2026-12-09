// Slide 9 e Slide 11 (Passo 4) - GABARITO ATIVIDADE: O Primeiro Banco (listar.js)
// Como rodar: node --env-file=.env listar.js
import { MongoClient } from 'mongodb';                           // Importa o cliente oficial do MongoDB

// Proteção caso rode sem --env-file=.env (Slide 10):
if (!process.env.MONGODB_URI) {
  console.error('❌ MONGODB_URI is undefined! Rode com: node --env-file=.env listar.js');
  process.exit(1);
}

const cliente = new MongoClient(process.env.MONGODB_URI);        // Cria o cliente com a connection string segura do .env

await cliente.connect();                                         // Conecta ao cluster M0 no MongoDB Atlas
console.log('✅ Conectado ao MongoDB');                           // Confirmação visual no terminal

const produtos = cliente.db().collection('produtos');            // Seleciona o banco '/loja' (da URI) e a coleção 'produtos'

// Insere um novo produto (o MongoDB gera o _id: ObjectId automaticamente!):
await produtos.insertOne({
  nome: 'Capacete',
  preco: 45,
  categoria: 'EPI',                                              // Categoria usada também no Desafio Extra (Slide 12)
});

// Lista todos os documentos da coleção (os 3 inseridos no Compass + o Capacete!):
console.log(await produtos.find().toArray());

await cliente.close();                                           // Fecha a conexão ao terminar o script
