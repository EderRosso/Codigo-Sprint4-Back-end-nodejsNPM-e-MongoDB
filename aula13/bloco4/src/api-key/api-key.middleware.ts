// Slide 13 (Desafio Extra - Item 1) - src/api-key/api-key.middleware.ts: Exige x-api-key: SENAI-2026 (senão 401)
import { Injectable, NestMiddleware } from '@nestjs/common';     // Importa @Injectable e NestMiddleware
import type { Request, Response, NextFunction } from 'express';  // Importa Request, Response e NextFunction

@Injectable()                                                    // Marca a classe como injetável
export class ApiKeyMiddleware implements NestMiddleware {        // Implementa NestMiddleware
  use(req: Request, res: Response, next: NextFunction) {         // Roda nas rotas de escrita de /convidados e em /info/secreto
    const chave = req.headers['x-api-key'];                      // Lê o header 'x-api-key'

    if (chave !== 'SENAI-2026') {                                // Sem 'x-api-key' igual a 'SENAI-2026'...
      return res.status(401).json({ message: 'Chave inválida' }); // ...responde Status 401 Unauthorized!
    }                                                            // Fecha o if

    next();                                                      // Com a chave correta, libera a operação!
  }                                                              // Fecha use()
}                                                                // Fecha ApiKeyMiddleware
