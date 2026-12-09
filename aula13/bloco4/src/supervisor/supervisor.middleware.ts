// Slide 10 e 12 (Passos 3 e 4) - src/supervisor/supervisor.middleware.ts: Protege a Área do Supervisor (403)
import { Injectable, NestMiddleware } from '@nestjs/common';     // Importa @Injectable e NestMiddleware
import type { Request, Response, NextFunction } from 'express';  // Importa Request, Response e NextFunction

@Injectable()                                                    // Marca a classe como injetável
export class SupervisorMiddleware implements NestMiddleware {    // Implementa NestMiddleware
  use(req: Request, res: Response, next: NextFunction) {         // Roda antes das rotas do AdminController
    const papel = req.headers['x-user-role'];                    // Lê o header 'x-user-role'

    if (papel !== 'supervisor') {                                // Passo 4: Sem 'x-user-role: supervisor'...
      return res.status(403).json({ message: 'Negado' });        // ...barra com Status 403 Forbidden!
    }                                                            // Fecha o if

    next();                                                      // Com 'x-user-role: supervisor', libera para o AdminController!
  }                                                              // Fecha use()
}                                                                // Fecha SupervisorMiddleware
