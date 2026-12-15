// Slide 6 (Bloco 2) - src/produtos/schemas/produto.schema.ts: Produto com campo 'protegido' (default: false)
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

  // Slide 6: Produtos essenciais (ex.: EPI obrigatório da obra) recebem protegido: true -> bloqueia exclusão com 403!
  @Prop({ default: false })
  protegido!: boolean;
}

export const ProdutoSchema = SchemaFactory.createForClass(Produto);
