// Slide 6 (Bloco 2) - src/info/info.controller.ts: Lendo headers e IP da requisição com @Headers e @Ip
import { Controller, Get, Headers, Ip } from '@nestjs/common';   // Importa os decorators @Headers e @Ip do NestJS

@Controller('info')                                              // Define o prefixo '/info' para as rotas deste controller
export class InfoController {                                    // Exporta a classe InfoController

  // Slide 6 (Topo): GET http://localhost:3000/info -> Lê o header 'user-agent' e o IP do cliente
  @Get()                                                         // Atende requisições GET em '/info'
  quemSouEu(
    @Headers('user-agent') agente: string,                       // Extrai apenas o cabeçalho 'user-agent' enviado pelo cliente
    @Ip() ip: string,                                            // Extrai o endereço IP de origem da requisição
  ) {
    return { agente, ip };                                       // Devolve um JSON com o navegador/app ('agente') e o 'ip' (Status 200)
  }                                                              // Fecha o método quemSouEu()

  // Slide 6 (Baixo): GET http://localhost:3000/info/todos -> Lê TODOS os headers enviados na requisição
  @Get('todos')                                                  // Atende requisições GET em '/info/todos'
  todos(@Headers() headers: Record<string, string>) {            // @Headers() vazio captura o dicionário completo de cabeçalhos
    return headers;                                              // Devolve todos os headers da requisição em formato JSON
  }                                                              // Fecha o método todos()
}                                                                // Fecha a classe InfoController
