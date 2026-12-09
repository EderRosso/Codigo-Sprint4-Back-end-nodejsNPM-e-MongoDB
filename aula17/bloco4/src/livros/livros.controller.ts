// Checkpoint 1 (Critérios 2 e 5) - src/livros/livros.controller.ts: Rotas de /livros documentadas no Swagger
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

@ApiTags('livros')
@Controller('livros')
export class LivrosController {
  private livros = [
    { id: 1, titulo: 'Dom Casmurro', autor: 'Machado de Assis', ano: 1899 },
    { id: 2, titulo: 'Memórias Póstumas de Brás Cubas', autor: 'Machado de Assis', ano: 1881 },
    { id: 3, titulo: 'A Hora da Estrela', autor: 'Clarice Lispector', ano: 1977 },
    { id: 4, titulo: 'Código Limpo', autor: 'Robert C. Martin', ano: 2008 },
  ];

  @Get()
  @ApiOperation({ summary: 'Lista o acervo de livros (com filtros opcionais por autor e ano)' })
  @ApiQuery({ name: 'autor', required: false, example: 'machado' })
  @ApiQuery({ name: 'ano', required: false, example: 1899 })
  @ApiResponse({ status: 200, description: 'Lista de livros retornada com sucesso' })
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
  @ApiOperation({ summary: 'Busca um livro específico pelo ID' })
  @ApiParam({ name: 'id', example: 1 })
  @ApiResponse({ status: 200, description: 'Livro encontrado' })
  @ApiResponse({ status: 400, description: 'ID inválido (não numérico)' })
  @ApiResponse({ status: 404, description: 'Livro não encontrado no acervo' })
  buscar(@Param('id', ParseIntPipe) id: number) {
    const livro = this.livros.find((l) => l.id === id);
    if (!livro) {
      throw new NotFoundException(`Livro com ID ${id} não localizado em nosso acervo`);
    }
    return livro;
  }
}
