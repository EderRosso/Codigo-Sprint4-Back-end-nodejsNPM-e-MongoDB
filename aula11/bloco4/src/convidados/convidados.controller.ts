// Slide 14 (Bloco 4) - GABARITO DESAFIO EXTRA: A Foto do Convidado (POST /convidados/:id/foto)
import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  ParseIntPipe,
  UploadedFile,
  UseInterceptors,
  ParseFilePipe,
  MaxFileSizeValidator,
  FileTypeValidator,
} from '@nestjs/common';                                         // Importa decorators, ParseIntPipe e validadores de upload
import { FileInterceptor } from '@nestjs/platform-express';      // Importa FileInterceptor
import { diskStorage } from 'multer';                            // Importa diskStorage
import { extname } from 'node:path';                             // Importa extname
import { randomUUID } from 'node:crypto';                        // Importa randomUUID
import { ConvidadosService } from './convidados.service.js';     // Importa ConvidadosService
import { CreateConvidadoDto } from './dto/create-convidado.dto.js';
import { UpdateConvidadoDto } from './dto/update-convidado.dto.js';

// Configuração de armazenamento com nome único UUID reutilizada na rota de foto do convidado:
const storage = diskStorage({                                    // Define onde e com qual nome salvar a foto
  destination: './uploads',                                      // Pasta './uploads'
  filename: (req, file, cb) =>                                   // Gera nome UUID + extensão original (.jpg / .png)
    cb(null, randomUUID() + extname(file.originalname)),
});

@Controller('convidados')                                        // Define o prefixo '/convidados'
export class ConvidadosController {                              // Exporta ConvidadosController
  constructor(private readonly service: ConvidadosService) {}    // Injeta o ConvidadosService

  @Get()                                                         // GET /convidados -> Lista todos os convidados
  listar() {
    return this.service.findAll();
  }

  // Slide 14 (Passo 2): GET /convidados/:id passa a mostrar o campo 'foto' depois do upload!
  @Get(':id')                                                    // GET /convidados/1
  buscar(@Param('id', ParseIntPipe) id: number) {                // Valida e converte :id com ParseIntPipe
    return this.service.findOne(id);                             // Retorna o convidado (incluindo o campo 'foto')
  }

  @Post()                                                        // POST /convidados -> Cria um novo convidado
  criar(@Body() dados: CreateConvidadoDto) {
    return this.service.create(dados);
  }

  @Patch(':id')                                                  // PATCH /convidados/:id -> Atualiza dados parciais
  atualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dados: UpdateConvidadoDto,
  ) {
    return this.service.update(id, dados);
  }

  // Slide 14 (Passo 1): POST /convidados/:id/foto recebe a foto e guarda a URL no convidado!
  @Post(':id/foto')                                              // Atende POST http://localhost:3000/convidados/1/foto
  @UseInterceptors(FileInterceptor('file', { storage }))         // Salva o arquivo enviado no campo 'file' usando o storage UUID
  enviarFoto(
    @Param('id', ParseIntPipe) id: number,                       // Converte e valida o :id do convidado com ParseIntPipe
    @UploadedFile(
      new ParseFilePipe({                                        // Valida tamanho (até 2 MB) e tipo (jpeg/png):
        validators: [
          new MaxFileSizeValidator({ maxSize: 2 * 1024 * 1024 }),
          new FileTypeValidator({ fileType: /(jpeg|png)$/ }),
        ],
      }),
    )
    file: Express.Multer.File,                                   // Arquivo recebido pelo Multer
  ) {
    const foto = `/uploads/${file.filename}`;                    // Monta a URL pública da foto (ex: "/uploads/3f2a9c1e-....png")
    return this.service.update(id, { foto });                    // Guarda a URL no convidado e devolve a ficha atualizada!
  }                                                              // Fecha enviarFoto()
}                                                                // Fecha ConvidadosController
