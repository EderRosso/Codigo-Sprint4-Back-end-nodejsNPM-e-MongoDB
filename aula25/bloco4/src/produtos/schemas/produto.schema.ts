// Slides 11 e 12 (Bloco 4) - src/produtos/schemas/produto.schema.ts: Garantia embutida + Fabricante por referência (ObjectId + ref)
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { Fabricante } from '../../fabricantes/schemas/fabricante.schema.js';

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

  // Slide 5 (Embutido): pequeno e exclusivo deste produto
  @Prop({
    type: {
      meses: { type: Number, min: 0 },
      tipo: { type: String, trim: true },
    },
    _id: false,
  })
  garantia?: { meses: number; tipo: string };

  // Slide 11 (Passo 3): Campo de referência com ObjectId + ref: Fabricante.name!
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Fabricante.name })
  fabricante?: Fabricante;
}

export const ProdutoSchema = SchemaFactory.createForClass(Produto);
