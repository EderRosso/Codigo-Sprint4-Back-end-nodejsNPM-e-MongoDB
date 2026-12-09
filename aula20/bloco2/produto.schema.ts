// Slide 5 (Bloco 2) - produto.schema.ts: A "planta baixa" do documento Produto com @Schema e @Prop
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';    // Importa os decorators e a fábrica de Schema

@Schema({ timestamps: true })                                    // Cria automaticamente os campos createdAt e updatedAt no MongoDB
export class Produto {                                           // Classe que define a estrutura do documento
  @Prop({ required: true, trim: true })                          // Campo obrigatório + remove espaços do início e do fim (" Luva " -> "Luva")
  nome!: string;

  @Prop({ required: true, min: 0 })                              // Campo obrigatório + número maior ou igual a zero
  preco!: number;

  @Prop({ enum: ['Eletrônicos', 'Ferramentas', 'EPI'] })         // Só permite valores exatos desta lista (dica: somar required: true se obrigatório!)
  categoria!: string;
}

// Converte a classe Produto em um Schema real do Mongoose:
export const ProdutoSchema = SchemaFactory.createForClass(Produto);
