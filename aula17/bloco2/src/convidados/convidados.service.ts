// Bloco 2 - src/convidados/convidados.service.ts: Service simples de convidados para testar o Swagger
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

  create(dados: ConvidadoDoc) {
    const novo = { id: this.convidados.length + 1, ...dados };
    this.convidados.push(novo);
    return novo;
  }

  remove(id: number) {
    const existe = this.convidados.some((c) => c.id === id);
    if (!existe) throw new NotFoundException(`Convidado ${id} não encontrado`);
    this.convidados = this.convidados.filter((c) => c.id !== id);
  }
}
