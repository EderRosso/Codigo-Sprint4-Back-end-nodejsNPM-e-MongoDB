// Slide 7 (Bloco 2) - src/media/media.controller.ts: Recebendo arquivo via multipart/form-data com FileInterceptor
import { Controller, Post, UploadedFile, UseInterceptors } from '@nestjs/common'; // Decorators do NestJS para rotas e upload
import { FileInterceptor } from '@nestjs/platform-express';      // Interceptor que usa o Multer para ler 1 arquivo do formulário
import 'multer';                                                 // Carrega a tipagem global Express.Multer.File do @types/multer

@Controller('media')                                             // Define o prefixo '/media' para todas as rotas desta classe
export class MediaController {                                   // Exporta a classe MediaController

  // Slide 7 e 8: POST http://localhost:3000/media/upload
  @Post('upload')                                                // Atende requisições POST em '/media/upload'
  @UseInterceptors(FileInterceptor('file'))                      // Intercepta o campo chamado 'file' enviado no multipart/form-data
  enviar(@UploadedFile() file: Express.Multer.File) {            // @UploadedFile() injeta o arquivo processado pelo Multer na variável 'file'
    return {                                                     // Devolve um JSON (Status 201 Created) com os metadados do arquivo recebido:
      nome: file.originalname,                                   // Nome original do arquivo no computador do cliente (ex: "ana.jpg")
      tipo: file.mimetype,                                       // Tipo MIME do arquivo (ex: "image/jpeg" ou "image/png")
      tamanho: file.size,                                        // Tamanho total do arquivo em bytes (ex: 48213)
    };                                                           // Fecha o objeto retornado
  }                                                              // Fecha o método enviar()
}                                                                // Fecha a classe MediaController
