// Slides 11 e 12 (Bloco 4) - src/produtos/schemas/produto.schema.ts: Schema do Produto com 'protegido' e 'excluidoEm'
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })
export class Produto {
  @Prop({ required: true, trim: true })
  nome!: string;

  @Prop({ required: true, min: [0, 'Preço não pode ser negativo'] })
  preco!: number;

  @Prop({ required: true, enum: ['Eletrônicos', 'Ferramentas', 'EPI'] })
  categoria!: string;

  @Prop({ default: 0, min: [0, 'Estoque não pode ser negativo'] })
  estoque!: number;

  @Prop({ default: true })
  ativo!: boolean;

  @Prop({ required: true, unique: true, uppercase: true, trim: true })
  codigo!: string;

  @Prop({ default: false })                                      // Slide 11 (Passo 3): 403 ao tentar excluir!
  protegido!: boolean;

  @Prop({ type: Date })                                          // Slide 11 (Passo 4) e Slide 12 (lixeira > 30 dias)
  excluidoEm?: Date;
}

export const ProdutoSchema = SchemaFactory.createForClass(Produto);
