// Bloco 2 - src/produtos/schemas/produto.schema.ts: Planta baixa do Produto no MongoDB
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

  @Prop({ required: true, unique: true, uppercase: true, trim: true })
  codigo!: string;
}

export const ProdutoSchema = SchemaFactory.createForClass(Produto);
