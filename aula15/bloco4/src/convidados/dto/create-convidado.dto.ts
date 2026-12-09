// Bloco 4 - src/convidados/dto/create-convidado.dto.ts: DTO para criação de convidado
export class CreateConvidadoDto {                                // Exporta CreateConvidadoDto
  nome!: string;                                                 // Nome obrigatório
  idade!: number;                                                // Idade obrigatória
  email!: string;                                                // E-mail obrigatório (único -> 409 se repetir!)
}                                                                // Fecha CreateConvidadoDto
