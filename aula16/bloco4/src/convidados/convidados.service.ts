// Slide 13 (Bloco 4) - src/convidados/convidados.service.ts: Service CRUD de Convidados recebendo dados validados
import { Injectable, NotFoundException } from '@nestjs/common';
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

  findAll() {
    return this.convidados;
  }

  findOne(id: number) {
    const c = this.convidados.find((x) => x.id === id);
    if (!c) throw new NotFoundException(`Convidado ${id} não encontrado`);
    return c;
  }

  create(dados: CreateConvidadoDto) {
    const novo: Convidado = { id: this.convidados.length + 1, ...dados };
    this.convidados.push(novo);
    return novo;
  }

  replace(id: number, dados: CreateConvidadoDto) {
    const atual = this.findOne(id);
    const i = this.convidados.indexOf(atual);
    this.convidados[i] = { id, ...dados };
    return this.convidados[i];
  }

  update(id: number, dados: UpdateConvidadoDto) {
    const atual = this.findOne(id);
    return Object.assign(atual, dados);
  }
}
