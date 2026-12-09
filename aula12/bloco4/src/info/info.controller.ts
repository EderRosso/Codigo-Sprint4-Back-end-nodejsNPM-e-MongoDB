// Slides 10, 12 e 13 (Bloco 4) - GABARITO ATIVIDADE: A Rota Secreta (/info e /info/secreto) + Desafio (/info/visitas)
import {
  Controller,
  Get,
  Post,
  Headers,
  Ip,
  Res,
  UnauthorizedException,
} from '@nestjs/common';                                         // Importa decorators e UnauthorizedException (Status 401)
import type { Response } from 'express';                         // Slide 11: Importa o tipo Response do Express

@Controller('info')                                              // Passo 1: Controller 'info' (prefixo '/info')
export class InfoController {                                    // Exporta a classe InfoController

  // Slide 12 (Passo 2): GET /info devolve user-agent e ip
  @Get()                                                         // Atende GET http://localhost:3000/info
  quemSouEu(
    @Headers('user-agent') agente: string,                       // Lê o cabeçalho 'user-agent'
    @Ip() ip: string,                                            // Lê o endereço IP do cliente
  ) {
    return { agente, ip };                                       // Resultado esperado: 200 {"agente": "Thunder...", "ip": "::1"}
  }                                                              // Fecha quemSouEu()

  // Slide 6: GET /info/todos devolve todos os headers da requisição
  @Get('todos')                                                  // Atende GET http://localhost:3000/info/todos
  todos(@Headers() headers: Record<string, string>) {            // Captura todos os cabeçalhos
    return headers;                                              // Devolve todos os headers em JSON
  }                                                              // Fecha todos()

  // Slide 9: POST /info/login cria um cookie de sessão seguro
  @Post('login')                                                 // Atende POST http://localhost:3000/info/login
  login(@Res({ passthrough: true }) res: Response) {             // passthrough: true permite usar res.cookie e return juntos
    res.cookie('sessao', 'a8f3c2', {                             // Define o cookie 'sessao=a8f3c2':
      httpOnly: true,                                            // Protege contra leitura por JavaScript (XSS)
      secure: true,                                              // Só trafega por HTTPS (ou localhost)
      sameSite: 'strict',                                        // Protege contra envio por outros sites (CSRF)
      maxAge: 60 * 60 * 1000,                                    // Expira em 1 hora
    });                                                          // Fecha res.cookie
    return { mensagem: 'Logado!' };                              // Devolve confirmação de login
  }                                                              // Fecha login()

  // Slide 10 e Slide 12 (Passos 3 e 4): GET /info/secreto exige o header x-api-key: SENAI-2026
  @Get('secreto')                                                // Atende GET http://localhost:3000/info/secreto
  secreto(
    @Headers('x-api-key') chave?: string,                        // Lê o header 'x-api-key' enviado na requisição
  ) {
    if (chave !== 'SENAI-2026') {                                // Passo 4: Sem chave ou com chave errada...
      throw new UnauthorizedException('Chave inválida');         // ...devolve Status 401 Unauthorized ("Chave inválida")!
    }                                                            // Fecha o if
    return { conteudo: 'Conteúdo Secreto' };                     // Com x-api-key: SENAI-2026 -> devolve 200 {"conteudo": "Conteúdo Secreto"}
  }                                                              // Fecha secreto()

  // Slide 13 (Desafio Extra - Item 3): GET /info/visitas que conta as visitas do cliente num cookie
  @Get('visitas')                                                // Atende GET http://localhost:3000/info/visitas
  contarVisitas(
    @Headers('cookie') cookieHeader: string | undefined,         // Lê o header 'Cookie' enviado pelo navegador/Thunder Client
    @Res({ passthrough: true }) res: Response,                   // Permite gravar o cookie atualizado na resposta
  ) {
    const match = cookieHeader?.match(/visitas=(\d+)/);          // Procura o valor atual de 'visitas=' dentro dos cookies
    const visitasAtuais = match ? Number(match[1]) : 0;          // Converte para número (ou 0 se for a primeira visita)
    const novasVisitas = visitasAtuais + 1;                      // Incrementa o contador de visitas

    res.cookie('visitas', String(novasVisitas), {                // Salva o novo total no cookie 'visitas'
      httpOnly: true,                                            // Cookie protegido (HttpOnly)
      maxAge: 60 * 60 * 1000,                                    // Dura 1 hora
    });                                                          // Fecha res.cookie

    return {                                                     // Devolve o total de visitas em JSON (Status 200 OK):
      mensagem: `Esta é a sua visita número ${novasVisitas}!`,
      visitas: novasVisitas,
    };                                                           // Fecha o return
  }                                                              // Fecha contarVisitas()
}                                                                // Fecha InfoController
