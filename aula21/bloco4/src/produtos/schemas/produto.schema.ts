// Slide 11 (Bloco 4) - src/produtos/schemas/produto.schema.ts: Schema do Produto Industrial no MongoDB
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })                                    // Cria createdAt e updatedAt automaticamente
export class Produto {
  @Prop({ required: true, trim: true })
  nome!: string;

  @Prop({ required: true, min: [0, 'Preço não pode ser negativo'] })
  preco!: number;

  @Prop({
    required: true,
    enum: ['Eletrônicos', 'Ferramentas', 'EPI'],
  })
  categoria!: string;

  @Prop({ default: 0, min: [0, 'Estoque não pode ser negativo'] })
  estoque!: number;

  @Prop({ default: true })
  ativo!: boolean;

  // Índice unique no MongoDB: impede cadastrar dois produtos com o mesmo código (erro 11000 -> 409 Conflict)
  @Prop({ required: true, unique: true, uppercase: true, trim: true })
  codigo!: string;
}

export const ProdutoSchema = SchemaFactory.createForClass(Produto);
