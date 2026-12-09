// Slide 8 (Bloco 3) - src/convidados/convidados.service.ts: Service que fornece a lista de convidados
import { Injectable } from '@nestjs/common';                     // Importa o decorator @Injectable

@Injectable()                                                    // Marca a classe como Service injetável
export class ConvidadosService {                                 // Exporta ConvidadosService
  private convidados = [                                         // Lista de convidados na memória:
    { id: 1, nome: 'Ana', idade: 28, email: 'ana@email.com' },
    { id: 2, nome: 'Bruno', idade: 17, email: 'bruno@email.com' },
  ];                                                             // Fecha a lista

  findAll() {                                                    // Retorna todos os convidados da lista
    return this.convidados;
  }                                                              // Fecha findAll()
}                                                                // Fecha ConvidadosService
