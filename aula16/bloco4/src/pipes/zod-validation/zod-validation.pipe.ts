// Slide 9 e 12 (Passo 1) - src/pipes/zod-validation/zod-validation.pipe.ts: Porteiro de validação com Zod
import { BadRequestException, PipeTransform } from '@nestjs/common'; // Importa BadRequestException (400) e PipeTransform
import { ZodType } from 'zod';                                   // Importa ZodType do Zod

export class ZodValidationPipe implements PipeTransform {        // Implementa PipeTransform do NestJS
  constructor(private schema: ZodType) {}                        // Recebe o schema do Zod no construtor

  transform(valor: unknown) {                                    // Valida o dado antes de chegar ao Controller:
    const r = this.schema.safeParse(valor);                      // Executa a validação segura do Zod
    if (!r.success) {                                            // Se algum campo falhou:
      const erros = r.error.issues.map(                          // Lista todos os erros encontrados de uma vez:
        (i) => `${i.path.join('.')}: ${i.message}`,              // Formato: "campo: mensagem"
      );
      throw new BadRequestException(erros);                      // Devolve 400 Bad Request com o array de erros!
    }
    return r.data;                                               // Devolve o objeto limpo e validado!
  }                                                              // Fecha transform()
}                                                                // Fecha ZodValidationPipe
