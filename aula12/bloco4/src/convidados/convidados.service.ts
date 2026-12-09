// Slide 13 (Bloco 4) - src/convidados/convidados.service.ts: Service de Convidados para o Desafio Extra
import { Injectable, NotFoundException } from '@nestjs/common';  // Importa @Injectable e NotFoundException
import { CreateConvidadoDto } from './dto/create-convidado.dto.js';

export interface Convidado {                                     // Interface que representa um Convidado
  id: number;
  nome: string;
  idade: number;
  email: string;
}

@Injectable()                                                    // Marca a classe como Service injetável
export class ConvidadosService {                                 // Exporta ConvidadosService
  private convidados: Convidado[] = [                            // Lista inicial de convidados na memória:
    { id: 1, nome: 'Ana', idade: 28, email: 'ana@email.com' },
    { id: 2, nome: 'Bruno', idade: 17, email: 'bruno@email.com' },
  ];                                                             // Fecha a lista

  findAll() {                                                    // 1. Retorna todos os convidados
    return this.convidados;
  }

  findOne(id: number) {                                          // 2. Busca 1 convidado pelo ID
    const convidado = this.convidados.find((c) => c.id === id);
    if (!convidado) {
      throw new NotFoundException(`Convidado ${id} não encontrado`);
    }
    return convidado;
  }

  create(dados: CreateConvidadoDto) {                            // 3. Cria novo convidado e devolve o objeto com o novo ID
    const novo: Convidado = { id: this.convidados.length + 1, ...dados };
    this.convidados.push(novo);
    return novo;
  }
}                                                                // Fecha ConvidadosService
