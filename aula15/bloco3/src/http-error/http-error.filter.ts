// Slide 9 (Bloco 3) - src/http-error/http-error.filter.ts: Filtro que padroniza TODAS as exceções HTTP da API
import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';                                           // Importa @Catch, ExceptionFilter e HttpException
import type { Request, Response } from 'express';                // Importa os tipos Request e Response do Express

@Catch(HttpException)                                            // Captura qualquer HttpException (400, 401, 403, 404, 409, 500...)
export class HttpErrorFilter implements ExceptionFilter {        // Implementa a interface ExceptionFilter do NestJS
  catch(exception: HttpException, host: ArgumentsHost) {         // Método executado automaticamente ao ocorrer uma HttpException
    const ctx = host.switchToHttp();                             // Acessa o contexto HTTP da requisição atual
    const req = ctx.getRequest<Request>();                       // Pega o Request (para ler req.url)
    const res = ctx.getResponse<Response>();                     // Pega o Response (para enviar o JSON padronizado)
    const status = exception.getStatus();                        // Extrai o Status Code (ex: 400, 404, 500)
    const corpo = exception.getResponse() as any;                // Extrai o corpo/mensagem original da exceção

    res.status(status).json({                                    // Envia o JSON padronizado com timestamp e path:
      statusCode: status,                                        // Código do status HTTP
      message: corpo.message ?? corpo,                           // Mensagem legível do erro
      timestamp: new Date().toISOString(),                       // Data/hora exata no formato ISO 8601
      path: req.url,                                             // Rota acessada que gerou o erro (ex: "/produtos/99")
    });                                                          // Fecha res.status(status).json()
  }                                                              // Fecha catch()
}                                                                // Fecha HttpErrorFilter
