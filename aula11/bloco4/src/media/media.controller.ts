// Slide 13 (Bloco 4) - GABARITO ATIVIDADE: O Avatar do Usuário (POST /media/upload)
import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
  ParseFilePipe,
  MaxFileSizeValidator,
  FileTypeValidator,
} from '@nestjs/common';                                         // Importa decorators e validadores de upload do NestJS
import { FileInterceptor } from '@nestjs/platform-express';      // Importa o FileInterceptor
import { diskStorage } from 'multer';                            // Importa diskStorage do Multer
import { extname } from 'node:path';                             // Importa extname para pegar a extensão (.jpg, .png)
import { randomUUID } from 'node:crypto';                        // Importa randomUUID para gerar nome único

@Controller('media')                                             // Passo 2: Controller 'media' (prefixo '/media')
export class MediaController {                                   // Exporta MediaController

  // Slide 13 (Passos 2, 3 e 4): POST /media/upload salvando com UUID e aceitando só jpg/png de até 2 MB
  @Post('upload')                                                // Rota POST http://localhost:3000/media/upload
  @UseInterceptors(
    FileInterceptor('file', {                                    // Lê o campo 'file' enviado no multipart/form-data
      storage: diskStorage({                                     // Passo 3: Salva no disco com diskStorage e nome UUID:
        destination: './uploads',                                // Pasta './uploads' na raiz do projeto
        filename: (req, file, cb) =>                             // Função que monta o nome único do arquivo:
          cb(null, randomUUID() + extname(file.originalname)),   // Exemplo gerado: "3f2a9c1e-8b4d-4c1a-9e2f-1a2b3c4d5e6f.png"
      }),                                                        // Fecha diskStorage
    }),                                                          // Fecha FileInterceptor
  )
  enviar(
    @UploadedFile(
      new ParseFilePipe({                                        // Passo 4: Valida tamanho (até 2 MB) e tipo (jpg/png):
        validators: [
          new MaxFileSizeValidator({ maxSize: 2 * 1024 * 1024 }), // Máximo 2 MB (2.097.152 bytes)
          new FileTypeValidator({ fileType: /(jpeg|png)$/ }),    // Aceita apenas image/jpeg e image/png (barra nota.txt com 400!)
        ],
      }),                                                        // Fecha ParseFilePipe
    )
    file: Express.Multer.File,                                   // Arquivo validado e salvo em ./uploads
  ) {
    return { url: `/uploads/${file.filename}` };                 // Resultado esperado: 201 {"url": "/uploads/3f2a9c1e-....png"}
  }                                                              // Fecha enviar()
}                                                                // Fecha MediaController
