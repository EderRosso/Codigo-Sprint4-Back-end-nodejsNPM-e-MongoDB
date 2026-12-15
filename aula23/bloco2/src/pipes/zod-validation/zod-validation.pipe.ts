// Bloco 2 - src/pipes/zod-validation/zod-validation.pipe.ts: Porteiro Zod para criação e atualização
import { BadRequestException, PipeTransform } from '@nestjs/common';
import { ZodType } from 'zod';

export class ZodValidationPipe implements PipeTransform {
  constructor(private schema: ZodType) {}

  transform(valor: unknown) {
    const resultado = this.schema.safeParse(valor);
    if (!resultado.success) {
      const erros = resultado.error.issues.map(
        (issue) => `${issue.path.join('.')}: ${issue.message}`,
      );
      throw new BadRequestException(erros);
    }
    return resultado.data;                                       // Campos extras (_id, createdAt, __v, codigo omitido) são descartados!
  }
}
