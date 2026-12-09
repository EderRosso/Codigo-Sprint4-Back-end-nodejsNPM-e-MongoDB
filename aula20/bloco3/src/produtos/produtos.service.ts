// Slide 9 (Bloco 3) - src/produtos/produtos.service.ts: Injetando Model<Produto> com @InjectModel(Produto.name)
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import type { Model } from 'mongoose';
import { Produto } from './schemas/produto.schema.js';

@Injectable()
export class ProdutosService {
  constructor(
    @InjectModel(Produto.name)                                   // Produto.name === 'Produto' -> coleção 'produtos'
    private produtoModel: Model<Produto>,
  ) {}

  async listar() {
    return this.produtoModel.find().exec();                      // Busca todos os documentos da coleção 'produtos'
  }
}
