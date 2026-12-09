// Slide 10 (Bloco 3) - src/produtos/produtos.service.ts: Primeira consulta real ao MongoDB usando @InjectModel
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';                  // Injeta o Model 'Produto' do Mongoose
import type { Model } from 'mongoose';                           // Tipo Model do Mongoose

@Injectable()
export class ProdutosService {
  constructor(
    @InjectModel('Produto') private produtoModel: Model<any>,    // Model conectado ao pool global do Mongoose
  ) {}

  // Tudo com banco é assíncrono: async + .exec() devolvendo Promise
  async listar() {
    return this.produtoModel.find().exec();                      // Busca todos os documentos da coleção 'produtos'
  }
}
