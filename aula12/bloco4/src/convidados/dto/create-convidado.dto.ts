// Bloco 4 - src/convidados/dto/create-convidado.dto.ts: DTO para criar novo convidado
export class CreateConvidadoDto {                                // Exporta a classe CreateConvidadoDto
  nome!: string;                                                 // Nome obrigatório
  idade!: number;                                                // Idade obrigatória
  email!: string;                                                // E-mail obrigatório
}                                                                // Fecha CreateConvidadoDto
