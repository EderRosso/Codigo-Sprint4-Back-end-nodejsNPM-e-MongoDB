// Slide 11 (Passo 3 e 4) - src/produtos/produtos.service.ts: Injeta Model<Produto> e lê todos os produtos do banco
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import type { Model } from 'mongoose';
import { Produto } from './schemas/produto.schema.js';

@Injectable()
export class ProdutosService {
  constructor(
    @InjectModel(Produto.name)
    private produtoModel: Model<Produto>,
  ) {}

  async listar() {
    return this.produtoModel.find().exec();
  }
}
