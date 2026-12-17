// Slides 5 e 6 (Bloco 2) - src/produtos/schemas/produto.schema.ts: Hooks pre('save') e post('save') padronizando Produto e gerando slug!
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

  // Slide 5: Preenchido AUTOMATICAMENTE pelo hook pre('save')! (Ex.: "Óculos de proteção" -> "oculos-de-protecao")
  @Prop({ trim: true })
  slug?: string;
}

export const ProdutoSchema = SchemaFactory.createForClass(Produto);

// =========================================================================
// Slide 5 e 6: HOOK pre('save') — Roda ANTES de gravar no MongoDB!
// ⚠️ REGRA DE OURO (Slide 6): Use SEMPRE 'function ()', NUNCA arrow '() => {}'!
// Na arrow function, 'this' vira undefined. Com 'function ()', 'this' É o documento!
// =========================================================================
ProdutoSchema.pre('save', function () {
  this.nome = this.nome.trim();                                  // Remove espaços extras nas pontas
  this.codigo = this.codigo.toUpperCase();                       // "epi-2" -> "EPI-2"
  this.slug = this.nome
    .toLowerCase()                                               // Tudo minúsculo
    .normalize('NFD')                                            // Separa letras dos acentos ("ó" -> "o" + acento)
    .replace(/[\u0300-\u036f]/g, '')                             // Remove os acentos ("oculos de protecao")
    .replace(/[^a-z0-9\s-]/g, '')                                // Remove pontuações estranhas
    .replace(/\s+/g, '-');                                       // Troca espaços por hífen ("oculos-de-protecao")
});

// =========================================================================
// Slide 5: HOOK post('save') — Roda DEPOIS de gravar com sucesso no MongoDB!
// Recebe o documento já salvo (com _id, codigo padronizado e slug gerado!)
// =========================================================================
ProdutoSchema.post('save', function (doc) {
  console.log(`📦 Produto salvo: ${doc.codigo} (slug: ${doc.slug})`);
});
