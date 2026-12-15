// Bloco 2 - src/produtos/schemas/produto.schema.ts: Schema Mongoose do Produto (com timestamps automáticos)
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })                                    // Atualiza 'updatedAt' automaticamente a cada PATCH!
export class Produto {
  @Prop({ required: true, trim: true })
  nome!: string;

  @Prop({ required: true, min: [0, 'Preço não pode ser negativo'] }) // Validado na edição graças a runValidators: true!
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
