// Slide 12 (Desafio Extra - Item 3) - src/convidados/schemas/convidado.schema.ts: Levando os convidados para o MongoDB!
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })                                    // Cria createdAt e updatedAt automaticamente
export class Convidado {
  @Prop({ required: true, trim: true })                          // Nome completo do convidado
  nome!: string;

  // E-mail único e sempre em minúsculas: evita cadastrar o mesmo convidado duas vezes (erro 11000 -> 409)
  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email!: string;

  @Prop({ trim: true, default: 'Visitante' })                    // Empresa ou instituição (opcional, padrão 'Visitante')
  empresa!: string;

  @Prop({ default: false })                                      // Presença começa como false até ser confirmada
  confirmado!: boolean;
}

export const ConvidadoSchema = SchemaFactory.createForClass(Convidado);
