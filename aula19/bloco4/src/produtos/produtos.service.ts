// Slide 10 (Bloco 4) - src/produtos/produtos.service.ts: Consulta assíncrona na coleção 'produtos' do MongoDB Atlas
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import type { Model } from 'mongoose';

@Injectable()
export class ProdutosService {
  constructor(
    @InjectModel('Produto') private produtoModel: Model<any>,
  ) {}

  async listar() {
    return this.produtoModel.find().exec();
  }
}
