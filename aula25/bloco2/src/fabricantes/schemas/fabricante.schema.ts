// Slide 6 (Bloco 2) - src/fabricantes/schemas/fabricante.schema.ts: Schema da nova coleção 'fabricantes'
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })                                    // Cria createdAt e updatedAt automaticamente
export class Fabricante {
  @Prop({ required: true, trim: true })                          // Nome da marca (ex.: "Bosch", "3M", "Makita")
  nome!: string;

  @Prop({ trim: true })                                          // País de origem (ex.: "Alemanha")
  pais?: string;

  @Prop({ trim: true })                                          // Site oficial (ex.: "https://www.bosch.com.br")
  site?: string;
}

export const FabricanteSchema = SchemaFactory.createForClass(Fabricante);
