// Slides 8, 9 e 11 (Bloco 4) - src/usuarios/schemas/usuario.schema.ts: Guardião de acessos com bcryptjs + select: false!
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import * as bcrypt from 'bcryptjs';

@Schema({ timestamps: true })
export class Usuario {
  @Prop({ required: true, trim: true })
  nome!: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email!: string;

  // Slide 9 e 11: select: false tira a senha de todos os find()/findOne()/findById() por padrão!
  @Prop({ required: true, select: false })
  senha!: string;
}

export const UsuarioSchema = SchemaFactory.createForClass(Usuario);

// Slide 11 (Passo 3): Hook pre('save') com isModified('senha') + bcrypt.hash()
UsuarioSchema.pre('save', async function () {
  if (!this.isModified('senha')) return;                         // Só gera hash se a senha foi criada ou alterada!
  const salt = await bcrypt.genSalt(10);                         // Custo 10 + salt aleatório
  this.senha = await bcrypt.hash(this.senha, salt);              // Substitui texto puro pelo hash ($2b$10$...)
});

// Slide 11 (Passo 4): Hook post('save') registra o acesso no terminal após salvar
UsuarioSchema.post('save', function (doc) {
  console.log(`👤 Novo acesso registrado: ${doc.email}`);
});
