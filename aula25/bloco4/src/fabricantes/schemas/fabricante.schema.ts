// Slides 11 e 12 (Bloco 4) - src/fabricantes/schemas/fabricante.schema.ts: Schema de Fabricante
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })
export class Fabricante {
  @Prop({ required: true, trim: true })
  nome!: string;

  @Prop({ trim: true })
  pais?: string;

  @Prop({ trim: true })
  site?: string;
}

export const FabricanteSchema = SchemaFactory.createForClass(Fabricante);
