// Checkpoint 1 (Critérios 1, 2 e 3) - src/convidados/convidados.service.ts: CRUD completo em memória com filtro e 404/409
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import type {
  CreateConvidadoDto,
  UpdateConvidadoDto,
} from './schemas/convidado.schema.js';

export interface Convidado extends CreateConvidadoDto {
  id: number;
}

@Injectable()
export class ConvidadosService {
  private convidados: Convidado[] = [
    { id: 1, nome: 'Ana', idade: 28, email: 'ana@email.com' },
    { id: 2, nome: 'Bruno', idade: 17, email: 'bruno@email.com' },
  ];

  findAll(nome?: string) {
    if (!nome) return this.convidados;
    return this.convidados.filter((c) =>
      c.nome.toLowerCase().includes(nome.toLowerCase()),
    );
  }

  findOne(id: number) {
    const c = this.convidados.find((x) => x.id === id);
    if (!c) throw new NotFoundException(`Convidado ${id} não encontrado`);
    return c;
  }

  create(dados: CreateConvidadoDto) {
    if (this.convidados.some((c) => c.email === dados.email)) {
      throw new ConflictException('E-mail já cadastrado');
    }
    const proximoId =
      this.convidados.length > 0
        ? Math.max(...this.convidados.map((c) => c.id)) + 1
        : 1;
    const novo: Convidado = { id: proximoId, ...dados };
    this.convidados.push(novo);
    return novo;
  }

  replace(id: number, dados: CreateConvidadoDto) {
    const atual = this.findOne(id);
    if (this.convidados.some((c) => c.email === dados.email && c.id !== id)) {
      throw new ConflictException('E-mail já cadastrado');
    }
    const i = this.convidados.indexOf(atual);
    this.convidados[i] = { id, ...dados };
    return this.convidados[i];
  }

  update(id: number, dados: UpdateConvidadoDto) {
    const atual = this.findOne(id);
    if (
      dados.email &&
      this.convidados.some((c) => c.email === dados.email && c.id !== id)
    ) {
      throw new ConflictException('E-mail já cadastrado');
    }
    return Object.assign(atual, dados);
  }

  remove(id: number) {
    this.findOne(id);
    this.convidados = this.convidados.filter((x) => x.id !== id);
  }
}
