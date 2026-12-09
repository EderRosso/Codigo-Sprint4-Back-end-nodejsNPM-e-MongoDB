// Slide 5 (Bloco 3) - src/produtos/schemas/produto.schema.ts: Schema do Produto com @Schema e @Prop
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })                                    // Adiciona createdAt e updatedAt automaticamente
export class Produto {
  @Prop({ required: true, trim: true })                          // Nome obrigatório e sem espaços sobrando
  nome!: string;

  @Prop({ required: true, min: 0 })                              // Preço obrigatório e não negativo
  preco!: number;

  @Prop({
    required: true,                                              // Obrigatório + apenas valores da lista
    enum: ['Eletrônicos', 'Ferramentas', 'EPI'],
  })
  categoria!: string;
}

export const ProdutoSchema = SchemaFactory.createForClass(Produto);
