// Slides 8 e 9 (Bloco 3) - src/produtos/schemas/produto.schema.ts: Schema Mongoose com índice unique em 'codigo'
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })                                    // Cria createdAt e updatedAt automaticamente
export class Produto {
  @Prop({ required: true, trim: true })                          // Nome obrigatório e sem espaços sobrando
  nome!: string;

  @Prop({ required: true, min: [0, 'Preço não pode ser negativo'] }) // Regra do Schema: se violada, gera ValidationError
  preco!: number;

  @Prop({
    required: true,
    enum: ['Eletrônicos', 'Ferramentas', 'EPI'],                 // Aceita apenas estas 3 categorias
  })
  categoria!: string;

  @Prop({ default: 0, min: [0, 'Estoque não pode ser negativo'] })
  estoque!: number;

  @Prop({ default: true })
  ativo!: boolean;

  // Slide 8 (Proteção contra POST repetido):
  // unique: true cria um índice único no MongoDB. Repetir o código dispara erro code === 11000!
  @Prop({ required: true, unique: true, uppercase: true, trim: true })
  codigo!: string;
}

export const ProdutoSchema = SchemaFactory.createForClass(Produto);
