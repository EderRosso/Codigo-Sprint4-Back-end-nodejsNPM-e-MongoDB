// Bloco 4 - src/convidados/dto/update-convidado.dto.ts: DTO de atualização parcial (incluindo o campo 'foto')
export class UpdateConvidadoDto {                                // Exporta a classe UpdateConvidadoDto
  nome?: string;                                                 // Nome opcional
  idade?: number;                                                // Idade opcional
  email?: string;                                                // E-mail opcional
  foto?: string;                                                 // Slide 14: Campo opcional 'foto' para guardar "/uploads/..."
}                                                                // Fecha UpdateConvidadoDto
