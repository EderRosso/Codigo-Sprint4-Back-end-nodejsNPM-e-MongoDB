// Slides 11 e 12 (Bloco 4) - GABARITO COMPLETO: Schema do Produto Industrial + Regras do Desafio Extra!
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })                                    // Slide 11 (Passo 2): Cria createdAt e updatedAt automaticamente
export class Produto {
  // 1. Nome obrigatório com trim (remove espaços nas pontas)
  @Prop({ required: true, trim: true })
  nome!: string;

  // 2. Preço obrigatório com mensagem personalizada no min (Slide 12 - Item 3)
  @Prop({ required: true, min: [0, 'Preço não pode ser negativo'] })
  preco!: number;

  // 3. Categoria obrigatória restrita aos 3 valores do enum
  @Prop({
    required: true,
    enum: ['Eletrônicos', 'Ferramentas', 'EPI'],
  })
  categoria!: string;

  // 4. Estoque com valor padrão 0 e não negativo
  @Prop({ default: 0, min: [0, 'Estoque não pode ser negativo'] })
  estoque!: number;

  // 5. Ativo com valor padrão true
  @Prop({ default: true })
  ativo!: boolean;

  // 6. Slide 12 (Desafio Extra - Item 1): Código único (índice unique no MongoDB) sempre em MAIÚSCULAS (ex.: EPI-001)
  @Prop({ required: true, unique: true, uppercase: true, trim: true })
  codigo!: string;

  // 7. Slide 7 e 12 (Desafio Extra - Item 1): Array de textos (SEMPRE informar type: [String]!)
  @Prop({ type: [String], default: [] })
  tags!: string[];

  // 8. Slide 12 (Desafio Extra - Item 2): Data de validade obrigatória SOMENTE para produtos da categoria 'EPI'!
  @Prop({
    type: Date,
    required: function (this: Produto) {
      return this.categoria === 'EPI';
    },
  })
  validade?: Date;
}

export const ProdutoSchema = SchemaFactory.createForClass(Produto);
