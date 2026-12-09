// Slide 10 (Bloco 3) - src/livros/livros.controller.ts: Rotas de /livros documentadas na tag 'livros'
import {
  Controller,
  Get,
  Param,
  Query,
  ParseIntPipe,
  NotFoundException,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiQuery,
  ApiParam,
} from '@nestjs/swagger';

@ApiTags('livros')                                               // Agrupa na tag 'livros' em /docs
@Controller('livros')
export class LivrosController {
  private livros = [
    { id: 1, titulo: 'Dom Casmurro', autor: 'Machado de Assis', ano: 1899 },
    { id: 2, titulo: 'Memórias Póstumas de Brás Cubas', autor: 'Machado de Assis', ano: 1881 },
    { id: 3, titulo: 'A Hora da Estrela', autor: 'Clarice Lispector', ano: 1977 },
    { id: 4, titulo: 'Código Limpo', autor: 'Robert C. Martin', ano: 2008 },
  ];

  @Get()
  @ApiOperation({ summary: 'Lista livros com filtros opcionais por autor e ano' })
  @ApiQuery({ name: 'autor', required: false, example: 'machado' })
  @ApiQuery({ name: 'ano', required: false, example: 1899 })
  @ApiResponse({ status: 200, description: 'Acervo retornado com sucesso' })
  listar(@Query('autor') autor?: string, @Query('ano') ano?: string) {
    let lista = this.livros;
    if (autor) {
      lista = lista.filter((l) =>
        l.autor.toLowerCase().includes(autor.toLowerCase()),
      );
    }
    if (ano) {
      lista = lista.filter((l) => l.ano === Number(ano));
    }
    return lista;
  }

  @Get(':id')
  @ApiOperation({ summary: 'Busca um livro pelo ID' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiResponse({ status: 200, description: 'Livro encontrado' })
  @ApiResponse({ status: 400, description: 'ID inválido' })
  @ApiResponse({ status: 404, description: 'Livro não encontrado' })
  buscar(@Param('id', ParseIntPipe) id: number) {
    const livro = this.livros.find((l) => l.id === id);
    if (!livro) throw new NotFoundException(`Livro ${id} não encontrado`);
    return livro;
  }
}
