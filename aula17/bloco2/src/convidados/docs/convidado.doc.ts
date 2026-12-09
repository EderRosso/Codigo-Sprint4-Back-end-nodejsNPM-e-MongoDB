// Slide 7 (Bloco 2) - src/convidados/docs/convidado.doc.ts: Classe de documentação com @ApiProperty para o Swagger
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ConvidadoDoc {                                      // Classe lida pelo Swagger para desenhar o JSON no Try it out:
  @ApiProperty({ example: 'Ana Souza' })                         // Campo obrigatório com exemplo visível
  nome!: string;

  @ApiProperty({ example: 28 })                                  // Campo numérico obrigatório com exemplo
  idade!: number;

  @ApiProperty({ example: 'ana@x.com' })                         // E-mail obrigatório com exemplo
  email!: string;

  @ApiPropertyOptional({ example: '(51) 99999-0000' })           // Campo opcional (não ganha asterisco vermelho no Swagger!)
  telefone?: string;
}
