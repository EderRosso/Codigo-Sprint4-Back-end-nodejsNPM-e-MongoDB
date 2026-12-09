// Slide 12 (Desafio Extra - Itens 1 e 2) - GABARITO: Filtrando por categoria 'EPI' e contando documentos!
// Como rodar: node --env-file=.env buscar-e-contar.js
import { MongoClient } from 'mongodb';                           // Importa o MongoClient

if (!process.env.MONGODB_URI) {
  console.error('❌ MONGODB_URI is undefined! Rode com: node --env-file=.env buscar-e-contar.js');
  process.exit(1);
}

const cliente = new MongoClient(process.env.MONGODB_URI);        // Cria o cliente usando a URI do .env
await cliente.connect();                                         // Abre a conexão com o Atlas
console.log('✅ Conectado ao MongoDB');

const produtos = cliente.db().collection('produtos');            // Seleciona a coleção 'produtos' do banco 'loja'

// Item 1 do Slide 12: Busca somente os produtos onde categoria === 'EPI':
const epis = await produtos.find({ categoria: 'EPI' }).toArray();
console.log('\n🦺 Produtos da categoria EPI:');
console.log(epis);
console.log('EPIs:', epis.length);                               // Quantidade de EPIs encontrados

// Item 2 do Slide 12: Conta o total geral de documentos na coleção 'produtos':
console.log('Total:', await produtos.countDocuments());

await cliente.close();                                           // Fecha a conexão
