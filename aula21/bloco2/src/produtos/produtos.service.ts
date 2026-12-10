// Slide 5 (Bloco 2) - src/produtos/produtos.service.ts: Gravando documentos no MongoDB com create() e save()
import { Injectable } from '@nestjs/common';                     // Torna a classe injetável pelo NestJS
import { InjectModel } from '@nestjs/mongoose';                  // Injeta o Model registrado via forFeature
import { Model } from 'mongoose';                                // Tipo genérico Model<T> do Mongoose
import { Produto } from './schemas/produto.schema.js';           // Classe Schema de Produto
import type { CreateProdutoDto } from './schemas/produto-zod.schema.js'; // DTO gerado pelo Zod (z.infer)

@Injectable()
export class ProdutosService {
  constructor(
    @InjectModel(Produto.name) private produtoModel: Model<Produto>, // Fábrica conectada à coleção 'produtos'
  ) {}

  // Lista todos os produtos já salvos no MongoDB (para conferirmos o cadastro!)
  async listar() {
    return this.produtoModel.find().exec();                      // Busca todos os documentos da coleção
  }

  // Slide 5 - FORMA 1 (Mais usada): create() com await!
  // ⚠️ SEM await, o método devolveria uma Promise pendente ({}), não o documento salvo!
  async criar(dados: CreateProdutoDto) {
    const novo = await this.produtoModel.create(dados);          // Valida no Schema + grava no MongoDB + espera a resposta
    return novo;                                                 // Já volta com _id, createdAt, updatedAt e __v!
  }

  // Slide 5 - FORMA 2 (Alternativa didática): new Model() + save()
  // Útil quando precisamos alterar ou calcular campos do documento ANTES de gravar no banco!
  async criarComSave(dados: CreateProdutoDto) {
    const produto = new this.produtoModel(dados);                // 1. Monta o documento na memória (ainda não gravou!)
    produto.nome = produto.nome.toUpperCase();                   // 2. Transforma o nome para MAIÚSCULAS antes de salvar
    return produto.save();                                       // 3. Agora sim envia para o MongoDB e devolve o salvo!
  }
}
