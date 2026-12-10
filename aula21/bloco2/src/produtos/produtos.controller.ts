// Slides 6 e 7 (Bloco 2) - src/produtos/produtos.controller.ts: POST /produtos com Zod, 201 Created e Header Location
import { Body, Controller, Get, Post, Res } from '@nestjs/common'; // Decorators HTTP do NestJS
import type { Response } from 'express';                         // Tipo Response do Express (import type exigido com isolatedModules)
import { ZodValidationPipe } from '../pipes/zod-validation/zod-validation.pipe.js'; // Porteiro Zod
import { ProdutosService } from './produtos.service.js';         // Service que conversa com o MongoDB
import { produtoSchema, type CreateProdutoDto } from './schemas/produto-zod.schema.js'; // Schema Zod e tipo DTO

@Controller('produtos')                                          // Prefixo da rota: /produtos
export class ProdutosController {
  constructor(private readonly service: ProdutosService) {}      // Injeta o ProdutosService

  // GET /produtos -> Lista os produtos gravados no MongoDB
  @Get()
  listar() {
    return this.service.listar();
  }

  // Slide 6: POST /produtos -> Valida com Zod, salva no banco, devolve 201 Created + header Location!
  // 💡 DICA: Passamos o ZodValidationPipe DENTRO do @Body() para validar SOMENTE o body (e não o objeto 'res'!)
  @Post()
  async criar(
    @Body(new ZodValidationPipe(produtoSchema)) dados: CreateProdutoDto, // Etapa 2: Zod valida o JSON antes de entrar aqui
    @Res({ passthrough: true }) res: Response,                   // passthrough: true permite definir header E ainda usar 'return novo'!
  ) {
    const novo = await this.service.criar(dados);                // Etapas 3, 4 e 5: Service -> Schema Mongoose -> MongoDB (_id gerado)
    res.setHeader('Location', `/produtos/${novo._id}`);          // Boa prática REST: informa no header ONDE o novo recurso mora!
    return novo;                                                 // Etapa 6: @Post() já responde Status 201 Created automaticamente!
  }

  // Rota extra didática (Slide 5) para demonstrar new Model() + save() convertendo o nome para MAIÚSCULAS:
  @Post('com-save')
  async criarComSave(
    @Body(new ZodValidationPipe(produtoSchema)) dados: CreateProdutoDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    const novo = await this.service.criarComSave(dados);         // Chama o exemplo com new + produto.save()
    res.setHeader('Location', `/produtos/${novo._id}`);          // Também envia o cabeçalho Location
    return novo;                                                 // Responde 201 Created com o nome em MAIÚSCULAS
  }
}
