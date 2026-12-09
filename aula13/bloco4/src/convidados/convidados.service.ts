// Slide 13 (Bloco 4) - src/convidados/convidados.service.ts: Service CRUD completo de Convidados
import { Injectable, NotFoundException } from '@nestjs/common';  // Importa @Injectable e NotFoundException
import { CreateConvidadoDto } from './dto/create-convidado.dto.js';
import { UpdateConvidadoDto } from './dto/update-convidado.dto.js';

@Injectable()                                                    // Marca a classe como Service injetável
export class ConvidadosService {                                 // Exporta ConvidadosService
  private convidados = [                                         // Lista inicial de convidados na memória:
    { id: 1, nome: 'Ana', idade: 28, email: 'ana@email.com' },
    { id: 2, nome: 'Bruno', idade: 17, email: 'bruno@email.com' },
  ];                                                             // Fecha a lista

  findAll() {                                                    // 1. Lista todos os convidados (GET /convidados)
    return this.convidados;
  }

  findOne(id: number) {                                          // 2. Busca 1 convidado por ID (GET /convidados/:id)
    const c = this.convidados.find((x) => x.id === id);
    if (!c) {
      throw new NotFoundException(`Convidado ${id} não encontrado`);
    }
    return c;
  }

  create(dados: CreateConvidadoDto) {                            // 3. Cria novo convidado (POST /convidados)
    const novo = { id: this.convidados.length + 1, ...dados };
    this.convidados.push(novo);
    return novo;
  }

  replace(id: number, dados: CreateConvidadoDto) {               // 4. Substitui ficha inteira (PUT /convidados/:id)
    const atual = this.findOne(id);
    const i = this.convidados.indexOf(atual);
    this.convidados[i] = { id, ...dados };
    return this.convidados[i];
  }

  update(id: number, dados: UpdateConvidadoDto) {                // 5. Atualiza campos parciais (PATCH /convidados/:id)
    const atual = this.findOne(id);
    return Object.assign(atual, dados);
  }

  remove(id: number) {                                           // 6. Remove convidado (DELETE /convidados/:id)
    this.findOne(id);
    this.convidados = this.convidados.filter((x) => x.id !== id);
  }
}                                                                // Fecha ConvidadosService
