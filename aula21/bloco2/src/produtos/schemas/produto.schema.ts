// Slide 4 (Etapa 4 da Jornada) - src/produtos/schemas/produto.schema.ts: Planta baixa do Produto no MongoDB
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';  // Decorators do @nestjs/mongoose

@Schema({ timestamps: true })                                    // Gera createdAt e updatedAt automaticamente em todo cadastro!
export class Produto {
  @Prop({ required: true, trim: true })                          // Nome obrigatório e sem espaços sobrando nas pontas
  nome!: string;

  @Prop({ required: true, min: [0, 'Preço não pode ser negativo'] }) // Preço obrigatório e >= 0
  preco!: number;

  @Prop({
    required: true,                                              // Categoria obrigatória restrita aos 3 valores do enum
    enum: ['Eletrônicos', 'Ferramentas', 'EPI'],
  })
  categoria!: string;

  @Prop({ default: 0, min: [0, 'Estoque não pode ser negativo'] }) // Começa em 0 se não for enviado
  estoque!: number;

  @Prop({ default: true })                                       // Nasce ativo por padrão
  ativo!: boolean;

  @Prop({ required: true, unique: true, uppercase: true, trim: true }) // Código único (índice unique) sempre em MAIÚSCULAS
  codigo!: string;
}

export const ProdutoSchema = SchemaFactory.createForClass(Produto); // Converte a classe no Schema oficial do Mongoose
