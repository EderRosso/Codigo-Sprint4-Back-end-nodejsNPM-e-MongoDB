// Slide 11 (Desafio Extra - Item 3 / Questão 20) - src/pedidos/schemas/pedido.schema.ts: Pedido com status em enum!
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

@Schema({ timestamps: true })                                    // Cria createdAt e updatedAt automaticamente
export class Pedido {
  @Prop({ required: true, trim: true })                          // Nome do cliente que fez o pedido
  cliente!: string;

  @Prop({ required: true, min: [0, 'Valor não pode ser negativo'] }) // Valor total do pedido
  valor!: number;

  // Slide 11 (Questão 20): Status controlado por enum! Sempre nasce como 'pendente'
  @Prop({
    required: true,
    enum: ['pendente', 'enviado', 'entregue', 'cancelado'],
    default: 'pendente',
  })
  status!: string;
}

export const PedidoSchema = SchemaFactory.createForClass(Pedido);
