// Slide 13 (Desafio Extra - Item 3) - src/info/info.controller.ts: /info/secreto protegido por Middleware
import { Controller, Get, Headers, Ip } from '@nestjs/common';   // Importa @Controller, @Get, @Headers e @Ip

@Controller('info')                                              // Define o prefixo '/info'
export class InfoController {                                    // Exporta InfoController

  @Get()                                                         // GET /info -> Rota livre (não exige x-api-key)
  quemSouEu(@Headers('user-agent') agente: string, @Ip() ip: string) {
    return { agente, ip };
  }                                                              // Fecha quemSouEu()

  // Slide 13 (Item 3): Tiramos a checagem de dentro do /info/secreto e usamos o ApiKeyMiddleware!
  @Get('secreto')                                                // GET /info/secreto -> Protegido pelo ApiKeyMiddleware
  secreto() {                                                    // Só entra aqui se o ApiKeyMiddleware chamar next()
    return { conteudo: 'Conteúdo Secreto' };                     // Devolve 200 OK
  }                                                              // Fecha secreto()
}                                                                // Fecha InfoController
