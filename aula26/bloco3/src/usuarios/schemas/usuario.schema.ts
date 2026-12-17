// Slides 8 e 9 (Bloco 3) - src/usuarios/schemas/usuario.schema.ts: select: false + pre('save') com bcryptjs + post('save')!
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import * as bcrypt from 'bcryptjs';                              // Slide 10: bcryptjs tem a mesma API do bcrypt e funciona 100% no Windows!

@Schema({ timestamps: true })
export class Usuario {
  @Prop({ required: true, trim: true })
  nome!: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email!: string;

  // Slide 9 (Proteção 1): select: false garante que a senha NUNCA volte em find(), findOne() ou findById()!
  @Prop({ required: true, select: false })
  senha!: string;
}

export const UsuarioSchema = SchemaFactory.createForClass(Usuario);

// =========================================================================
// Slide 8: HOOK pre('save') assíncrono — gera hash com salt ANTES de gravar!
// ⚠️ Use SEMPRE 'async function ()', nunca arrow function!
// =========================================================================
UsuarioSchema.pre('save', async function () {
  // Se o usuário só trocou o nome e salvou, a senha NÃO mudou -> sai sem refazer "hash do hash"!
  if (!this.isModified('senha')) return;

  const salt = await bcrypt.genSalt(10);                         // Custo 10 + "tempero" aleatório (Salt)
  this.senha = await bcrypt.hash(this.senha, salt);              // Transforma texto puro em hash irreversível ($2b$10$...)!
});

// =========================================================================
// Slide 8: HOOK post('save') — registra log automático após salvar!
// =========================================================================
UsuarioSchema.post('save', function (doc) {
  console.log(`👤 Novo acesso registrado: ${doc.email}`);
});
