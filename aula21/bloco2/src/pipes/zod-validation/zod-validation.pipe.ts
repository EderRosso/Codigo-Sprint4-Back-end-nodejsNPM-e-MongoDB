// Slide 4 (Etapa 2 da Jornada) - src/pipes/zod-validation/zod-validation.pipe.ts: Porteiro Zod na entrada do POST
import { BadRequestException, PipeTransform } from '@nestjs/common'; // Erro 400 Bad Request e interface de Pipe
import { ZodType } from 'zod';                                   // Tipo genérico que aceita qualquer schema do Zod

export class ZodValidationPipe implements PipeTransform {        // Todo Pipe no NestJS implementa PipeTransform
  constructor(private schema: ZodType) {}                        // Recebe o schema Zod (ex.: produtoSchema) no construtor

  transform(valor: unknown) {                                    // Executa ANTES de o dado chegar ao método do Controller
    const resultado = this.schema.safeParse(valor);              // Valida os dados sem estourar exceção crua
    if (!resultado.success) {                                    // Se algum campo falhou nas regras do Zod:
      const erros = resultado.error.issues.map(                  // Monta lista amigável: "campo: motivo"
        (issue) => `${issue.path.join('.')}: ${issue.message}`,
      );
      throw new BadRequestException(erros);                      // Barra na porta com HTTP 400 Bad Request!
    }
    return resultado.data;                                       // Entrega o JSON validado e limpo ao Controller
  }
}
