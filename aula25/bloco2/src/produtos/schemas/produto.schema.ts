// Slides 5 e 6 (Bloco 2) - src/produtos/schemas/produto.schema.ts: Embutido (garantia) + Referência (fabricante)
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

  // Slide 5 (Documento EMBUTIDO / Embedded):
  // Pequeno e pertence SOMENTE a este produto -> mora direto dentro do documento do Produto!
  @Prop({
    type: {
      meses: { type: Number, min: 0 },
      tipo: { type: String, trim: true },
    },
    _id: false,                                                  // Não precisa gerar um _id extra para o subdocumento
  })
  garantia?: { meses: number; tipo: string };

  // Slide 6 (Documento por REFERÊNCIA):
  // Compartilhado entre vários produtos e pode mudar -> guarda SÓ o ObjectId ("RG") apontando para Fabricante!
  // ⚠️ Slide 10: SEMPRE use ref: Fabricante.name ('Fabricante') para não errar letra maiúscula/minúscula!
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: Fabricante.name })
  fabricante?: Fabricante;
}

export const ProdutoSchema = SchemaFactory.createForClass(Produto);
