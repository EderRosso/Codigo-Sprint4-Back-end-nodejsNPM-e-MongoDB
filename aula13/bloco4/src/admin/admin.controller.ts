// Slide 12 (Passo 2) - src/admin/admin.controller.ts: Controller da Área do Supervisor (/admin e /admin/relatorio)
import { Controller, Get } from '@nestjs/common';                // Importa @Controller e @Get

@Controller('admin')                                             // Define o prefixo '/admin'
export class AdminController {                                   // Exporta AdminController

  // Slide 12: GET http://localhost:3000/admin
  @Get()                                                         // Atende GET /admin
  painel() {                                                     // Só executa se passar pelo SupervisorMiddleware
    return {                                                     // Devolve Status 200 OK
      area: 'Painel do Supervisor',
      acesso: 'Liberado',
    };
  }                                                              // Fecha painel()

  // Slide 12: GET http://localhost:3000/admin/relatorio
  @Get('relatorio')                                              // Atende GET /admin/relatorio
  relatorio() {                                                  // Também protegido pelo SupervisorMiddleware
    return {                                                     // Devolve Status 200 OK
      relatorio: 'Relatório Geral do Sistema SENAI 2026',
      status: 'Confidencial',
    };
  }                                                              // Fecha relatorio()
}                                                                // Fecha AdminController
