// Bloco 4 - src/convidados/dto/create-convidado.dto.ts: DTO de criação de convidado
export class CreateConvidadoDto {                                // Exporta a classe CreateConvidadoDto
  nome!: string;                                                 // Nome obrigatório do convidado
  idade!: number;                                                // Idade obrigatória do convidado
  email!: string;                                                // E-mail obrigatório do convidado
  foto?: string;                                                 // URL opcional da foto do convidado (ex: "/uploads/....png")
}                                                                // Fecha CreateConvidadoDto
