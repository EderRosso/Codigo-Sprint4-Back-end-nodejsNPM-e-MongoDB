// Checkpoint 1 (Critério 4) - src/pipes/zod-validation/zod-validation.pipe.ts: Pipe de validação com Zod
import { BadRequestException, PipeTransform } from '@nestjs/common';
import { ZodType } from 'zod';

export class ZodValidationPipe implements PipeTransform {
  constructor(private schema: ZodType) {}

  transform(valor: unknown) {
    const r = this.schema.safeParse(valor);
    if (!r.success) {
      const erros = r.error.issues.map(
        (i) => `${i.path.join('.')}: ${i.message}`,
      );
      throw new BadRequestException(erros);
    }
    return r.data;
  }
}
