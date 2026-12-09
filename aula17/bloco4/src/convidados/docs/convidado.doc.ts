// Checkpoint 1 (Critério 5) - src/convidados/docs/convidado.doc.ts: Classes de documentação para o Swagger
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ConvidadoDoc {
  @ApiProperty({ example: 'Ana Souza', description: 'Nome completo (mínimo 3 letras)' })
  nome!: string;

  @ApiProperty({ example: 28, description: 'Idade inteira entre 0 e 120' })
  idade!: number;

  @ApiProperty({ example: 'ana.souza@email.com', description: 'E-mail válido e único' })
  email!: string;

  @ApiPropertyOptional({ example: '(51) 99999-0000', description: 'Telefone opcional' })
  telefone?: string;
}

export class UpdateConvidadoDoc {
  @ApiPropertyOptional({ example: 'Ana Silva' })
  nome?: string;

  @ApiPropertyOptional({ example: 29 })
  idade?: number;

  @ApiPropertyOptional({ example: 'ana.silva@email.com' })
  email?: string;

  @ApiPropertyOptional({ example: '(51) 98888-1111' })
  telefone?: string;
}
