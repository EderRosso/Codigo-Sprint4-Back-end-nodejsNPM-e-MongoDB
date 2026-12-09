// Slide 14 (Bloco 4) - src/convidados/convidados.service.ts: Service de Convidados com suporte ao campo 'foto'
import { Injectable, NotFoundException } from '@nestjs/common';  // Importa @Injectable e NotFoundException
import { CreateConvidadoDto } from './dto/create-convidado.dto.js';
import { UpdateConvidadoDto } from './dto/update-convidado.dto.js';

export interface Convidado {                                     // Interface tipando a ficha do convidado
  id: number;
  nome: string;
  idade: number;
  email: string;
  foto?: string;                                                 // Slide 14: Campo opcional que guarda a URL da foto
}

@Injectable()                                                    // Marca a classe como um Service injetável
export class ConvidadosService {                                 // Exporta ConvidadosService
  private convidados: Convidado[] = [                            // Lista inicial de convidados na memória:
    { id: 1, nome: 'Ana', idade: 28, email: 'ana@email.com' },
    { id: 2, nome: 'Bruno', idade: 17, email: 'bruno@email.com' },
  ];                                                             // Fecha a lista

  findAll() {                                                    // 1. Lista todos os convidados (GET /convidados)
    return this.convidados;
  }

  findOne(id: number) {                                          // 2. Busca 1 convidado por ID (GET /convidados/:id)
    const c = this.convidados.find((x) => x.id === id);          // Procura pelo ID numérico
    if (!c) {                                                    // Se o convidado não existir...
      throw new NotFoundException(`Convidado ${id} não encontrado`); // ...lança erro 404 Not Found!
    }
    return c;                                                    // Devolve o convidado encontrado (com o campo 'foto', se tiver!)
  }

  create(dados: CreateConvidadoDto) {                            // 3. Cria novo convidado (POST /convidados)
    const novo: Convidado = { id: this.convidados.length + 1, ...dados };
    this.convidados.push(novo);
    return novo;
  }

  update(id: number, dados: UpdateConvidadoDto) {                // 4. Atualiza campos do convidado (usado pelo POST /:id/foto!)
    const atual = this.findOne(id);                              // Busca o convidado (ou lança 404 se o ID não existir)
    return Object.assign(atual, dados);                          // Adiciona/atualiza o campo { foto: '/uploads/...' } no convidado!
  }
}                                                                // Fecha ConvidadosService
