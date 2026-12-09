// Slides 9, 10 e 12 (Bloco 3) - src/admin/admin.controller.ts: Rotas protegidas pelo SupervisorMiddleware
import { Controller, Get } from '@nestjs/common';                // Importa @Controller e @Get

@Controller('admin')                                             // Define o prefixo '/admin'
export class AdminController {                                   // Exporta AdminController

  @Get()                                                         // Atende GET http://localhost:3000/admin
  painel() {                                                     // Só executa se o SupervisorMiddleware chamar next()
    return { area: 'Painel do Supervisor', acesso: 'Liberado' }; // Status 200 OK
  }                                                              // Fecha painel()

  @Get('relatorio')                                              // Atende GET http://localhost:3000/admin/relatorio
  relatorio() {                                                  // Também protegido porque aplicamos forRoutes(AdminController)
    return { relatorio: 'Relatório Confidencial do Supervisor' }; // Status 200 OK
  }                                                              // Fecha relatorio()
}                                                                // Fecha AdminController
