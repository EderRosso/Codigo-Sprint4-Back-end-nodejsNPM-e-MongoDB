// Slides 9 e 10 (Bloco 3) - src/media/media.controller.ts: Salvando com diskStorage (UUID) e validando tipo/tamanho
import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
  ParseFilePipe,
  MaxFileSizeValidator,
  FileTypeValidator,
} from '@nestjs/common';                                         // Importa os decorators e validadores de arquivo do NestJS
import { FileInterceptor } from '@nestjs/platform-express';      // Importa o FileInterceptor
import { diskStorage } from 'multer';                            // Importa o motor de gravação em disco do Multer
import { extname } from 'node:path';                             // Importa extname para extrair a extensão (.jpg, .png)
import { randomUUID } from 'node:crypto';                        // Importa randomUUID para gerar um identificador único universal

@Controller('media')                                             // Define o prefixo '/media'
export class MediaController {                                   // Exporta a classe MediaController

  // Slide 9 e 10: POST /media/upload com nome único UUID e validação de tamanho (2 MB) e tipo (jpeg/png)
  @Post('upload')                                                // Atende POST http://localhost:3000/media/upload
  @UseInterceptors(
    FileInterceptor('file', {                                    // Intercepta o campo 'file' do multipart/form-data
      storage: diskStorage({                                     // Slide 9: Configura salvamento físico no disco:
        destination: './uploads',                                // Salva dentro da pasta './uploads'
        filename: (req, file, cb) =>                             // Define o nome do arquivo salvo no disco:
          cb(null, randomUUID() + extname(file.originalname)),   // Junta um UUID único + extensão original (ex: "3f2a9c1e-....png")
      }),                                                        // Fecha diskStorage
    }),                                                          // Fecha FileInterceptor
  )
  enviar(
    @UploadedFile(
      new ParseFilePipe({                                        // Slide 10: Pipe que valida o arquivo antes de entrar no método:
        validators: [
          new MaxFileSizeValidator({ maxSize: 2 * 1024 * 1024 }), // Permite no máximo 2 MB (2 * 1024 * 1024 bytes)
          new FileTypeValidator({ fileType: /(jpeg|png)$/ }),    // Permite apenas imagens MIME image/jpeg ou image/png
        ],
      }),                                                        // Fecha ParseFilePipe
    )
    file: Express.Multer.File,                                   // Arquivo validado e salvo no disco
  ) {
    return { url: `/uploads/${file.filename}` };                 // Devolve o caminho público para abrir no navegador (Status 201)
  }                                                              // Fecha o método enviar()
}                                                                // Fecha a classe MediaController
