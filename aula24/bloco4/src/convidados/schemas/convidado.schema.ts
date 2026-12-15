// Slide 12 (Desafio Extra - Item 3) - src/convidados/schemas/convidado.schema.ts: Convidado com Soft Delete no MongoDB!
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })
export class Convidado {
  @Prop({ required: true, trim: true })
  nome!: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email!: string;

  @Prop({ trim: true, default: 'Visitante' })
  empresa!: string;

  // Soft delete no MongoDB (evolução do soft delete em memória da Aula 09!):
  @Prop({ default: true })
  ativo!: boolean;

  @Prop({ type: Date })
  excluidoEm?: Date;
}

export const ConvidadoSchema = SchemaFactory.createForClass(Convidado);
