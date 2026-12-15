// Bloco 4 - src/pipes/zod-validation/zod-validation.pipe.ts: Porteiro Zod reutilizado em Produtos, Pedidos e Convidados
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
    return resultado.data;
  }
}
