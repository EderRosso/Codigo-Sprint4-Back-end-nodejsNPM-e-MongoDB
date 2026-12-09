// Slide 10 (Bloco 3) - src/supervisor/supervisor.middleware.ts: Exige x-user-role: supervisor (senão barra com 403)
import { Injectable, NestMiddleware } from '@nestjs/common';     // Importa @Injectable e NestMiddleware
import type { Request, Response, NextFunction } from 'express';  // Importa Request, Response e NextFunction

@Injectable()                                                    // Marca como classe injetável
export class SupervisorMiddleware implements NestMiddleware {    // Implementa a interface NestMiddleware
  use(req: Request, res: Response, next: NextFunction) {         // Método executado antes das rotas do AdminController
    const papel = req.headers['x-user-role'];                    // Lê o header 'x-user-role' enviado pelo cliente

    if (papel !== 'supervisor') {                                // Se não for exatamente 'supervisor'...
      return res.status(403).json({ message: 'Negado' });        // ...responde 403 Forbidden e encerra aqui com return!
    }                                                            // Fecha o if

    next();                                                      // Se for 'supervisor', libera a passagem para o AdminController!
  }                                                              // Fecha use()
}                                                                // Fecha SupervisorMiddleware
