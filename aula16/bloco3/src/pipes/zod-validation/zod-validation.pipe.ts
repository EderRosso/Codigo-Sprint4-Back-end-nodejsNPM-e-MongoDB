// Slide 9 (Bloco 3) - src/pipes/zod-validation/zod-validation.pipe.ts: Porteiro genérico de validação com Zod
import { BadRequestException, PipeTransform } from '@nestjs/common'; // Importa BadRequestException (400) e PipeTransform
import { ZodType } from 'zod';                                   // Importa o tipo genérico ZodType do Zod

export class ZodValidationPipe implements PipeTransform {        // Implementa PipeTransform do NestJS
  constructor(private schema: ZodType) {}                        // Recebe qualquer schema do Zod no construtor

  transform(valor: unknown) {                                    // Roda ANTES do Controller receber os dados:
    const r = this.schema.safeParse(valor);                      // Valida sem lançar exceção crua
    if (!r.success) {                                            // Se algum campo descumpriu a lista de regras:
      const erros = r.error.issues.map(                          // Formata todos os erros de uma vez:
        (i) => `${i.path.join('.')}: ${i.message}`,              // Ex: "nome: mínimo 3 letras"
      );
      throw new BadRequestException(erros);                      // Barra na porta com Status 400 Bad Request!
    }
    return r.data;                                               // Devolve o objeto limpo e validado!
  }                                                              // Fecha transform()
}                                                                // Fecha ZodValidationPipe
