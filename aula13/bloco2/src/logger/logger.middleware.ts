// Slide 6 (Bloco 2) - src/logger/logger.middleware.ts: Middleware que registra método, URL, status e tempo em ms
import { Injectable, NestMiddleware } from '@nestjs/common';     // Importa @Injectable e a interface NestMiddleware
import type { Request, Response, NextFunction } from 'express';  // Importa os tipos Request, Response e NextFunction do Express

@Injectable()                                                    // Marca a classe como injetável
export class LoggerMiddleware implements NestMiddleware {        // Implementa a interface NestMiddleware
  use(req: Request, res: Response, next: NextFunction) {         // Método executado antes da requisição chegar na rota
    const inicio = Date.now();                                   // Guarda o timestamp (em ms) do momento em que o pedido chegou

    res.on('finish', () => {                                     // Quando a resposta terminar de sair para o cliente:
      const ms = Date.now() - inicio;                            // Calcula quantos milissegundos demorou no total
      const { method, originalUrl: url } = req;                  // Pega o método HTTP (GET, POST...) e a URL original
      console.log(method, url, res.statusCode, ms + 'ms');       // Mostra no terminal: ex. "GET /convidados 200 3ms"
    });                                                          // Fecha o evento 'finish'

    next();                                                      // Slide 8: Libera a passagem da requisição para o Controller!
  }                                                              // Fecha o método use()
}                                                                // Fecha a classe LoggerMiddleware
