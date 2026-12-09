// Slide 6 e 12 (Passo 1) - src/logger/logger.middleware.ts: Middleware de log global
import { Injectable, NestMiddleware } from '@nestjs/common';     // Importa @Injectable e NestMiddleware
import type { Request, Response, NextFunction } from 'express';  // Importa tipos do Express

@Injectable()                                                    // Marca a classe como injetável
export class LoggerMiddleware implements NestMiddleware {        // Implementa NestMiddleware
  use(req: Request, res: Response, next: NextFunction) {         // Roda em toda requisição recebida
    const inicio = Date.now();                                   // Anota o horário de entrada (em ms)

    res.on('finish', () => {                                     // Quando a resposta terminar de ser enviada:
      const ms = Date.now() - inicio;                            // Calcula o tempo gasto em milissegundos
      const { method, originalUrl: url } = req;                  // Extrai o verbo HTTP e a URL
      console.log(method, url, res.statusCode, ms + 'ms');       // Exemplo no terminal: "GET /admin 200 2ms"
    });                                                          // Fecha o evento 'finish'

    next();                                                      // Libera a passagem da requisição!
  }                                                              // Fecha use()
}                                                                // Fecha LoggerMiddleware
