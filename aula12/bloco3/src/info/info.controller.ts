// Slides 6, 9 e 10 (Bloco 3) - src/info/info.controller.ts: Headers, Cookies seguros e Rota Secreta
import {
  Controller,
  Get,
  Post,
  Headers,
  Ip,
  Res,
  UnauthorizedException,
} from '@nestjs/common';                                         // Importa decorators e UnauthorizedException (401)
import type { Response } from 'express';                         // Slide 11: Importa o tipo Response do Express

@Controller('info')                                              // Define o prefixo '/info'
export class InfoController {                                    // Exporta a classe InfoController

  // Slide 6: GET /info -> Lê o header 'user-agent' e o IP do cliente
  @Get()                                                         // Atende GET http://localhost:3000/info
  quemSouEu(
    @Headers('user-agent') agente: string,                       // Lê o header 'user-agent'
    @Ip() ip: string,                                            // Lê o endereço IP
  ) {
    return { agente, ip };                                       // Devolve { agente, ip }
  }                                                              // Fecha quemSouEu()

  // Slide 6: GET /info/todos -> Devolve todos os headers da requisição
  @Get('todos')                                                  // Atende GET http://localhost:3000/info/todos
  todos(@Headers() headers: Record<string, string>) {            // Captura todos os headers
    return headers;                                              // Devolve o objeto com todos os headers
  }                                                              // Fecha todos()

  // Slide 9: POST /info/login -> Cria um cookie de sessão seguro com HttpOnly, Secure, SameSite e MaxAge
  @Post('login')                                                 // Atende POST http://localhost:3000/info/login
  login(@Res({ passthrough: true }) res: Response) {             // passthrough: true permite usar res.cookie() e manter o return!
    res.cookie('sessao', 'a8f3c2', {                             // Cria o cookie 'sessao=a8f3c2' no navegador/cliente:
      httpOnly: true,                                            // O JavaScript da página (document.cookie) não consegue ler (proteção XSS)
      secure: true,                                              // Só é enviado por conexões HTTPS (ou localhost)
      sameSite: 'strict',                                        // Outro site não consegue enviar esse cookie (proteção CSRF)
      maxAge: 60 * 60 * 1000,                                    // Validade de 1 hora em milissegundos (3.600.000 ms)
    });                                                          // Fecha res.cookie
    return { mensagem: 'Logado!' };                              // Devolve o JSON com Status 201 Created
  }                                                              // Fecha login()

  // Slide 10: GET /info/secreto -> Protege a rota exigindo o header 'x-api-key: SENAI-2026'
  @Get('secreto')                                                // Atende GET http://localhost:3000/info/secreto
  secreto(
    @Headers('x-api-key') chave?: string,                        // Lê o header 'x-api-key' enviado pelo cliente
  ) {
    if (chave !== 'SENAI-2026') {                                // Se não enviou a chave ou enviou chave diferente de 'SENAI-2026'...
      throw new UnauthorizedException('Chave inválida');         // ...responde Status 401 Unauthorized!
    }                                                            // Fecha o if
    return { conteudo: 'Conteúdo Secreto' };                     // Se a chave estiver certa, responde 200 OK com o conteúdo secreto!
  }                                                              // Fecha secreto()
}                                                                // Fecha InfoController
