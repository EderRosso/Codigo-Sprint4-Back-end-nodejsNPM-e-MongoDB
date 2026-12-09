// Slide 10 (Bloco 3) - src/convidados/convidados.service.ts: Service de convidados em memória
import { Injectable, NotFoundException } from '@nestjs/common';
import { ConvidadoDoc } from './docs/convidado.doc.js';

@Injectable()
export class ConvidadosService {
  private convidados = [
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

  create(dados: ConvidadoDoc) {
    const novo = { id: this.convidados.length + 1, ...dados };
    this.convidados.push(novo);
    return novo;
  }
}
