// Slides 11 e 12 (Bloco 4) - GABARITO COMPLETO: Cadastro sem expor senha + Conferir (.select('+senha') + bcrypt.compare) + Editar com save()!
import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import * as bcrypt from 'bcryptjs';
import { isValidObjectId, Model } from 'mongoose';
import { Usuario } from './schemas/usuario.schema.js';
import type { CreateUsuarioDto } from './schemas/usuario-zod.schema.js';

@Injectable()
export class UsuariosService {
  private readonly logger = new Logger(UsuariosService.name);

  constructor(
    @InjectModel(Usuario.name) private usuarioModel: Model<Usuario>,
  ) {}

  // GET /usuarios -> select: false no Schema já garante que a senha nunca volte!
  listar() {
    return this.usuarioModel.find().select('-__v').exec();
  }

  // POST /usuarios -> cria com hash automático no pre('save') e devolve SEM o campo senha!
  async criar(dados: CreateUsuarioDto) {
    try {
      const salvo = await this.usuarioModel.create(dados);
      const { senha: _removida, __v: _v, ...semSenha } = salvo.toObject();
      return semSenha;
    } catch (erro: any) {
      if (erro?.code === 11000) throw new ConflictException('E-mail já cadastrado');
      if (erro?.name === 'ValidationError') {
        const msgs = Object.values(erro.errors).map((e: any) => e.message);
        throw new BadRequestException(msgs);
      }
      this.logger.error('Falha ao criar usuário', erro?.stack);
      throw new InternalServerErrorException('Erro ao salvar usuário');
    }
  }

  // Slide 12 (Desafio Extra - Itens 1 e 2): POST /usuarios/conferir com .select('+senha') e bcrypt.compare()!
  async conferir(email: string, senha: string) {
    // Como 'senha' tem select: false no Schema, usamos .select('+senha') SOMENTE aqui para poder comparar!
    const u = await this.usuarioModel
      .findOne({ email: email.toLowerCase().trim() })
      .select('+senha')
      .exec();

    // Se encontrou o usuário, compara a senha digitada com o hash salvo usando bcrypt.compare()
    const ok = u ? await bcrypt.compare(senha, u.senha) : false;

    // Boa prática de segurança: devolve 401 genérico ("Dados inválidos") sem revelar se o e-mail existe!
    if (!ok || !u) {
      throw new UnauthorizedException('Dados inválidos');
    }

    return { mensagem: `Bem-vindo, ${u.nome}!` };
  }

  // Slide 12 (Desafio Extra - Item 3): Troca SÓ o nome usando .save() para provar que isModified('senha') funciona!
  async atualizarNome(id: string, nome: string) {
    if (!isValidObjectId(id)) throw new BadRequestException('ID inválido');

    const u = await this.usuarioModel.findById(id).exec();
    if (!u) throw new NotFoundException('Usuário não encontrado');

    u.nome = nome.trim();                                        // Altera apenas o nome (isModified('senha') = false!)
    await u.save();                                              // Dispara pre('save'), que PULA o bcrypt e preserva o hash original!

    const { __v: _v, ...limpo } = u.toObject();
    return limpo;
  }
}
