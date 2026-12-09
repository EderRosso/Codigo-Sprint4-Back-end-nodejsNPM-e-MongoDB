// Slide 10 (Passo 4) - src/convidados/docs/convidado.doc.ts: Classe de documentação do convidado para o Swagger
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ConvidadoDoc {
  @ApiProperty({ example: 'Ana Souza' })
  nome!: string;

  @ApiProperty({ example: 28 })
  idade!: number;

  @ApiProperty({ example: 'ana.souza@email.com' })
  email!: string;

  @ApiPropertyOptional({ example: '(51) 99999-0000' })
  telefone?: string;
}
