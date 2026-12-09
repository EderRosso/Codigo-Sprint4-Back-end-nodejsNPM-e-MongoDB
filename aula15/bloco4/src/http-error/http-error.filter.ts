// Slide 9 e 12 (Passo 3) - src/http-error/http-error.filter.ts: Filtro global padronizando erros com timestamp e path
import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';                                           // Importa @Catch, ExceptionFilter e HttpException
import type { Request, Response } from 'express';                // Importa os tipos Request e Response do Express

@Catch(HttpException)                                            // Captura todas as HttpException da API
export class HttpErrorFilter implements ExceptionFilter {        // Implementa ExceptionFilter
  catch(exception: HttpException, host: ArgumentsHost) {         // Executa automaticamente quando uma exceção HTTP é lançada
    const ctx = host.switchToHttp();                             // Contexto HTTP
    const req = ctx.getRequest<Request>();                       // Requisição (para ler req.url)
    const res = ctx.getResponse<Response>();                     // Resposta (para devolver o JSON padronizado)
    const status = exception.getStatus();                        // Código HTTP (400, 404, 409, 500...)
    const corpo = exception.getResponse() as any;                // Corpo original da exceção

    res.status(status).json({                                    // JSON padronizado de toda a API:
      statusCode: status,                                        // Status HTTP numérico
      message: corpo.message ?? corpo,                           // Mensagem clara do erro
      timestamp: new Date().toISOString(),                       // Data e hora exata ISO 8601
      path: req.url,                                             // Rota acessada (ex: "/produtos/99")
    });                                                          // Fecha res.status(status).json()
  }                                                              // Fecha catch()
}                                                                // Fecha HttpErrorFilter
