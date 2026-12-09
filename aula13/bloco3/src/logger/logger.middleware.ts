// Slide 6 (Bloco 3) - src/logger/logger.middleware.ts: Middleware global de log de requisições
import { Injectable, NestMiddleware } from '@nestjs/common';     // Importa @Injectable e NestMiddleware
import type { Request, Response, NextFunction } from 'express';  // Importa tipos do Express

@Injectable()                                                    // Marca como injetável
export class LoggerMiddleware implements NestMiddleware {        // Implementa NestMiddleware
  use(req: Request, res: Response, next: NextFunction) {         // Executa a cada requisição
    const inicio = Date.now();                                   // Marca o tempo inicial

    res.on('finish', () => {                                     // Quando a resposta terminar de sair:
      const ms = Date.now() - inicio;                            // Calcula duração em milissegundos
      const { method, originalUrl: url } = req;                  // Extrai método e URL
      console.log(method, url, res.statusCode, ms + 'ms');       // Imprime log no terminal
    });                                                          // Fecha res.on('finish')

    next();                                                      // Libera para o próximo middleware ou controller
  }                                                              // Fecha use()
}                                                                // Fecha LoggerMiddleware
