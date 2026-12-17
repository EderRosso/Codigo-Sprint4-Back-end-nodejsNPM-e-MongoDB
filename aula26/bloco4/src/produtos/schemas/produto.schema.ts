// Slide 5 (Bloco 4) - src/produtos/schemas/produto.schema.ts: Hooks pre('save') (trim, uppercase, slug) e post('save')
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

  @Prop({ trim: true })
  slug?: string;
}

export const ProdutoSchema = SchemaFactory.createForClass(Produto);

ProdutoSchema.pre('save', function () {
  this.nome = this.nome.trim();
  this.codigo = this.codigo.toUpperCase();
  this.slug = this.nome
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');
});

ProdutoSchema.post('save', function (doc) {
  console.log(`📦 Produto salvo: ${doc.codigo} (slug: ${doc.slug})`);
});
