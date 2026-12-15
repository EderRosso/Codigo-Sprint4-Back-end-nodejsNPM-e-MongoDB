// Slides 6 e 7 (Bloco 3) - src/produtos/schemas/produto.schema.ts: Produto com 'protegido' e 'excluidoEm' (Soft Delete!)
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

  @Prop({ default: true })                                       // Soft delete: ativo=true na vitrine, ativo=false na lixeira!
  ativo!: boolean;

  @Prop({ required: true, unique: true, uppercase: true, trim: true })
  codigo!: string;

  @Prop({ default: false })                                      // Slide 6: bloqueia exclusão com 403 Forbidden
  protegido!: boolean;

  @Prop({ type: Date })                                          // Slide 7: carimbo de quando foi arquivado (removido com $unset ao restaurar)
  excluidoEm?: Date;
}

export const ProdutoSchema = SchemaFactory.createForClass(Produto);
