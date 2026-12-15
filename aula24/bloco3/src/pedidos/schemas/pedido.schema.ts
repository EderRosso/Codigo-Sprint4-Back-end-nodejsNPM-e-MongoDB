// Slide 9 (Bloco 3) - src/pedidos/schemas/pedido.schema.ts: Pedido citando IDs de produtos em 'itens'
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })
export class Pedido {
  @Prop({ required: true, trim: true })
  cliente!: string;

  // Slide 9: Cada item guarda o ID do produto ('itens.produto') e a quantidade ('qtd')!
  @Prop({
    type: [
      {
        produto: { type: String, required: true },               // ID do produto referenciado
        qtd: { type: Number, required: true, min: 1 },           // Quantidade comprada
      },
    ],
    required: true,
  })
  itens!: { produto: string; qtd: number }[];
}

export const PedidoSchema = SchemaFactory.createForClass(Pedido);
