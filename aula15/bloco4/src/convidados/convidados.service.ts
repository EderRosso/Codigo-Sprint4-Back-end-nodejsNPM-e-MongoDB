// Slide 13 (Bloco 4) - GABARITO DESAFIO EXTRA: Convidados revisados com 400, 404, 409 Conflict e Logger na remoção!
import {
  Injectable,
  Logger,
  BadRequestException,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';                                           // Importa Logger e as exceções 400, 404 e 409
import { CreateConvidadoDto } from './dto/create-convidado.dto.js';
import { UpdateConvidadoDto } from './dto/update-convidado.dto.js';

@Injectable()                                                    // Marca a classe como Service injetável
export class ConvidadosService {                                 // Exporta ConvidadosService
  // Slide 13 (Item 3): Logger do NestJS para auditar remoções no terminal
  private readonly logger = new Logger(ConvidadosService.name);

  private convidados = [                                         // Lista inicial de convidados na memória:
    { id: 1, nome: 'Ana', idade: 28, email: 'ana@email.com' },
    { id: 2, nome: 'Bruno', idade: 17, email: 'bruno@email.com' },
  ];

  findAll() {                                                    // GET /convidados -> Lista todos
    return this.convidados;
  }

  findOne(id: number) {                                          // GET /convidados/:id -> Busca ou lança 404
    const c = this.convidados.find((x) => x.id === id);
    if (!c) {
      throw new NotFoundException(`Convidado ${id} não encontrado`); // 404 Not Found
    }
    return c;
  }

  create(dados: CreateConvidadoDto) {                            // POST /convidados
    // Slide 13 (Item 1): Evita criar registro quebrado (ou dar erro 500) devolvendo 400 Bad Request!
    if (!dados?.nome || !dados?.email) {
      throw new BadRequestException('Os campos nome e email são obrigatórios');
    }

    // Slide 13 (Item 2): Cadastro com e-mail que já existe deve devolver 409 Conflict!
    if (this.convidados.some((c) => c.email === dados.email)) {
      throw new ConflictException('E-mail já cadastrado');       // 409 Conflict
    }

    const novo = { id: this.convidados.length + 1, ...dados };   // Cria o novo convidado
    this.convidados.push(novo);
    return novo;                                                 // Devolve 201 Created
  }

  update(id: number, dados: UpdateConvidadoDto) {                // PATCH /convidados/:id
    const atual = this.findOne(id);                              // Garante 404 se o ID não existir
    if (
      dados?.email &&
      this.convidados.some((c) => c.email === dados.email && c.id !== id)
    ) {
      throw new ConflictException('E-mail já cadastrado');       // 409 Conflict se tentar usar e-mail de outro convidado
    }
    return Object.assign(atual, dados);                          // Atualiza campos enviados
  }

  remove(id: number) {                                           // DELETE /convidados/:id
    const convidado = this.findOne(id);                          // Garante 404 se o ID não existir
    this.convidados = this.convidados.filter((x) => x.id !== id); // Remove o convidado
    // Slide 13 (Item 3): Registra com o Logger toda vez que um convidado for removido!
    this.logger.warn(
      `Convidado removido: #${convidado.id} (${convidado.nome} - ${convidado.email})`,
    );
  }
}                                                                // Fecha ConvidadosService
