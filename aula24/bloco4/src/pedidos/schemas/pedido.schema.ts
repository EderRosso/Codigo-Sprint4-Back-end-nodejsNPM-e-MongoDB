// Bloco 4 - src/pedidos/schemas/pedido.schema.ts: Pedido com itens referenciando IDs de produtos
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })
export class Pedido {
  @Prop({ required: true, trim: true })
  cliente!: string;

  @Prop({
    type: [
      {
        produto: { type: String, required: true },
        qtd: { type: Number, required: true, min: 1 },
      },
    ],
    required: true,
  })
  itens!: { produto: string; qtd: number }[];
}

export const PedidoSchema = SchemaFactory.createForClass(Pedido);
