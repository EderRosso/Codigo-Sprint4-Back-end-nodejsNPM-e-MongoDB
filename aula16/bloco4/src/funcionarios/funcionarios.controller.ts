// Slide 12 (Passos 3 e 4) - GABARITO ATIVIDADE: O Validador de RH (POST /funcionarios)
import { Controller, Get, Post, Body, UsePipes } from '@nestjs/common'; // Importa decorators e @UsePipes
import { ZodValidationPipe } from '../pipes/zod-validation/zod-validation.pipe.js';
import {
  funcionarioSchema,
  type CreateFuncionarioDto,
} from './schemas/funcionario.schema.js';

@Controller('funcionarios')                                      // Define o prefixo '/funcionarios'
export class FuncionariosController {                            // Exporta FuncionariosController
  private funcionarios: Array<{ id: number } & CreateFuncionarioDto> = []; // Lista em memória

  @Get()                                                         // GET /funcionarios -> Lista funcionários validados
  listar() {
    return this.funcionarios;
  }

  // Slide 12: POST /funcionarios protegido pelo ZodValidationPipe(funcionarioSchema)!
  @Post()                                                        // Atende POST http://localhost:3000/funcionarios
  @UsePipes(new ZodValidationPipe(funcionarioSchema))            // Valida todos os campos antes de entrar no método!
  criar(@Body() dados: CreateFuncionarioDto) {                   // Dados já chegam limpos e validados
    const novo = { id: this.funcionarios.length + 1, ...dados }; // Cria o novo funcionário
    this.funcionarios.push(novo);                                // Adiciona na lista
    return novo;                                                 // Devolve 201 Created!
  }                                                              // Fecha criar()
}                                                                // Fecha FuncionariosController
