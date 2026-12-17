# 🚀 Sprint 4 — Codificação para Back-End: Node.js, NPM, NestJS e MongoDB

**Curso:** Programador Full-Stack — SENAI Canoas  
**Professor:** Éder Oliveira de Rosso  
**Status da Sprint:** 🟢 Em andamento (Aulas 01 a 26 concluídas)

---

## 📖 Sobre esta Sprint

Bem-vindo(a) ao repositório oficial de códigos da **Sprint 4 (Codificação para Back-End)** do curso **Programador Full-Stack**.

Nesta Sprint, saímos do navegador e mergulhamos no desenvolvimento de servidores modernos, seguros e escaláveis. A jornada começa pelos fundamentos internos do **Node.js** (Event Loop, gerenciamento de pacotes com NPM, sistema de módulos, manipulação de arquivos com `fs` e processamento de grandes volumes de dados com *Streams* e *Buffers*), passa por resiliência de servidores, variáveis de ambiente (`.env`) e protocolo **HTTP nativo**, e evolui até a construção de **APIs RESTful** profissionais com arquitetura em camadas utilizando **TypeScript** e **NestJS**, preparando a base para persistência de dados com **MongoDB**.

---

## 🛠️ Tecnologias, Ferramentas e Pré-requisitos

| Categoria | Tecnologia / Ferramenta | Finalidade na Sprint |
| :--- | :--- | :--- |
| **Runtime** | **Node.js** (v20+ LTS) | Execução de JavaScript/TypeScript no servidor (motor V8 + libuv) |
| **Gerenciador de Pacotes** | **NPM** / **NPX** | Instalação de dependências, scripts de automação e CLI |
| **Linguagem** | **JavaScript (ES6+)** & **TypeScript** | Tipagem estática, Decorators (`@Controller`, `@Get`, `@Post`) e POO |
| **Frameworks Back-End** | **Express** & **NestJS** | Middlewares HTTP e arquitetura modular corporativa (Controllers, Services, DTOs, Pipes) |
| **Banco de Dados** | **MongoDB** *(próximas etapas)* | Banco de dados NoSQL orientado a documentos |
| **Testes de API** | **Thunder Client** (VS Code) / Navegador | Disparo e inspeção de requisições HTTP (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) |

### Pré-requisitos para rodar os códigos localmente
1. Ter o **[Node.js](https://nodejs.org/)** (versão 20 LTS ou superior) instalado:
   ```bash
   node -v
   npm -v
   ```
2. Para as aulas de **NestJS** (Aula 07 em diante), instalar a CLI globalmente (uma única vez na máquina):
   ```bash
   npm install -g @nestjs/cli
   ```
3. Ter o **VS Code** com a extensão **Thunder Client** instalada para testar as rotas HTTP.

---

## 🗂️ Metodologia e Organização das Aulas

Cada aula do repositório possui sua própria pasta (`aula01/`, `aula02/`, ...) dividida pedagogicamente em **4 blocos progressivos**:

- 🔹 **`bloco1/`** — Aquecimento e revisão rápida dos conceitos da aula anterior.
- 🔹 **`bloco2/`** — Exemplos práticos fundamentais do tema do dia.
- 🔹 **`bloco3/`** — Aprofundamento técnico, boas práticas de mercado e recursos modernos.
- 🔹 **`bloco4/`** — **Atividade Prática ("Mão na Massa")** + **Desafio Extra** resolvidos passo a passo.

---

## 📅 Cronograma e Índice de Aulas

| Aula | Data | Tema Principal | Tecnologias / Conceitos-Chave | Pasta |
| :---: | :---: | :--- | :--- | :---: |
| **01** | 11/11/2026 | **Revisão Node.js e NPM** | Event Loop, Call Stack, Microtasks vs Macrotasks, `process`, `os`, `package.json`, `dayjs`, scripts NPM | [`aula01/`](./aula01) |
| **02** | 12/11/2026 | **Módulos (CommonJS e ESM), `path` e `fs`** | `require`/`module.exports` vs `import`/`export`, `path.join`, `fs` síncrono vs `fs/promises` com `await` | [`aula02/`](./aula02) |
| **03** | 13/11/2026 | **Streams e Buffers** | Manipulação binária (`Buffer`), `createReadStream`, `createWriteStream`, `pipeline`, `zlib` (Gzip) e `readline` | [`aula03/`](./aula03) |
| **04** | 16/11/2026 | **Tratamento de Exceções Global** | `try/catch` síncrono e assíncrono, `uncaughtException`, `unhandledRejection` e Middleware Global de Erro no Express | [`aula04/`](./aula04) |
| **05** | 17/11/2026 | **Variáveis de Ambiente e Configuração (`.env`)** | Segurança de credenciais, `dotenv`, `process.env`, `.env.example`, `.gitignore`, validação em `config.js` e `--env-file` | [`aula05/`](./aula05) |
| **06** | 18/11/2026 | **Networking e Primeiro Servidor HTTP** | DNS, IP, Portas, TCP/UDP, Verbos HTTP, Status Codes (`2xx`, `4xx`, `5xx`), módulo nativo `http`, respostas Texto/JSON/HTML | [`aula06/`](./aula06) |
| **07** | 19/11/2026 | **Estrutura de Projeto e Fundamentos do NestJS** | Arquitetura em camadas (`@Module`, `@Controller`, `@Injectable` Service), Nest CLI (`nest new`) e rotas iniciais | [`aula07/`](./aula07) |
| **08** | 23/11/2026 | **Route Handlers (`GET` e `POST`)** | `@Get()`, `@Post()`, filtros com `@Query()`, leitura de corpo JSON com `@Body()`, classes **DTO** e `@HttpCode(204)` | [`aula08/`](./aula08) |
| **09** | 24/11/2026 | **Route Handlers (`PUT`, `PATCH` e `DELETE`)** | CRUD completo em memória com `Service`, `@Param('id')`, substituição (`@Put`) vs atualização parcial (`@Patch`), `@Delete`, `NotFoundException` e *Soft Delete* | [`aula09/`](./aula09) |
| **10** | 25/11/2026 | **Rotas Dinâmicas (`Params`, `Query` e `ParseIntPipe`)** | Validação e conversão automática de parâmetros com `ParseIntPipe` (erro `400`), múltiplos filtros `@Query()` e rotas aninhadas (`:paiId/itens/:filhoId`) | [`aula10/`](./aula10) |
| **11** | 26/11/2026 | **Upload de Imagens e Mídia (`Multer` e `FileInterceptor`)** | `multipart/form-data`, `FileInterceptor`, `@UploadedFile()`, `diskStorage` com `randomUUID()`, validação com `ParseFilePipe` (`MaxFileSizeValidator`, `FileTypeValidator`) e arquivos estáticos (`useStaticAssets`) | [`aula11/`](./aula11) |
| **12** | 27/11/2026 | **Request e Response Avançados (`Headers` e `Cookies`)** | Leitura com `@Headers()` e `@Ip()`, escrita de headers com `@Header()` e `@Res({ passthrough: true })`, `Cache-Control`, `X-Total-Count`, `Location`, Cookies seguros (`HttpOnly`, `Secure`, `SameSite`) e proteção por `x-api-key` (`UnauthorizedException`) | [`aula12/`](./aula12) |
| **13** | 30/11/2026 | **Middlewares e Interceptação (`NestMiddleware` e `next()`)** | Ciclo de vida da requisição (`Middleware` → `Guard` → `Interceptor` → `Pipe` → `Handler`), `nest g mi`, `LoggerMiddleware` com `res.on('finish')`, `NestModule` e `MiddlewareConsumer` (`forRoutes('*')`, `AdminController` e filtro por `RequestMethod`) | [`aula13/`](./aula13) |
| **14** | 01/12/2026 | **Serverless Functions e Edge Runtime** | Servidor Tradicional vs. Serverless vs. Edge, *Cold Start* vs. *Warm*, cobrança por execução, funções estilo Vercel (`api/livro-do-dia.js`), Edge Runtime (`runtime: 'edge'`, Web `Request`/`Response`) e medição de latência (**TTFB** com `curl`) | [`aula14/`](./aula14) |
| **15** | 02/12/2026 | **Tratamento de Erros e Status Codes (`HttpException` e `ExceptionFilter`)** | Semáforo dos status (`2xx`, `4xx`, `5xx`), exceções do NestJS (`400`, `401`, `403`, `404`, `409 Conflict`, `500`), logs seguros com `Logger`, `nest g filter` e `HttpErrorFilter` global (`app.useGlobalFilters`) com `timestamp` e `path` | [`aula15/`](./aula15) |
| **16** | 03/12/2026 | **Validação de Dados com Zod (`z.object` e `ZodValidationPipe`)** | Schemas com `zod` (`z.string()`, `z.number()`, `z.enum()`, `.regex()`, `.optional()`, `.partial()`), inferência de tipos (`z.infer`), `safeParse` e `ZodValidationPipe` (`PipeTransform`) em `POST`, `PUT` e `PATCH` | [`aula16/`](./aula16) |
| **17** | 04/12/2026 | **Documentação com Swagger (`/docs`) · Checkpoint 1** | OpenAPI e documentação viva com `@nestjs/swagger` (`DocumentBuilder`, `SwaggerModule.setup('docs')`), `@ApiTags`, `@ApiOperation`, `@ApiResponse`, `@ApiProperty`, `@ApiBody`, `.addBearerAuth()` e entrega do **Checkpoint 1** (API completa em memória) | [`aula17/`](./aula17) |
| **18** | 07/12/2026 | **Integração Node + MongoDB com Segurança (Atlas e `.env`)** | SQL (tabelas/JOIN) vs. MongoDB (coleções, documentos, BSON e `_id` `ObjectId`), MongoDB Atlas (cluster M0), Compass, 3 trancas de segurança (`readWrite`, IP whitelist, `.env`/`.gitignore`) e driver oficial `mongodb` (`insertOne`, `find`, `countDocuments`) | [`aula18/`](./aula18) |
| **19** | 08/12/2026 | **Introdução ao Mongoose ODM (`@nestjs/mongoose` e `ConfigModule`)** | O que é ODM (*Object Document Mapper*), `ConfigModule.forRoot({ isGlobal: true })`, `MongooseModule.forRootAsync`, pool único de conexões, monitoramento (`onConnectionCreate`: `connected`/`disconnected`/`reconnected`), prévia `@InjectModel` e health check `GET /saude` com `@InjectConnection()` | [`aula19/`](./aula19) |
| **20** | 09/12/2026 | **Schemas e Models com Mongoose (`@Schema`, `@Prop` e `forFeature`)** | Diferença entre `Schema`, `Model` e `Documento`, `@Schema({ timestamps: true })`, `@Prop` (`required`, `min`, `enum`, `default`, `trim`, `unique`, `uppercase`, `type: [String]`, `Date`), `SchemaFactory.createForClass()`, `MongooseModule.forFeature()` e `@InjectModel(Produto.name)` | [`aula20/`](./aula20) |
| **21** | 10/12/2026 | **CRUD: Criação (`POST`, `201`, `Location` e Erros Tratados)** | Jornada do dado no `POST`, `create()` vs `new + save()` com `await`, `201 Created` e header `Location` (`@Res({ passthrough: true })`), idempotência e índice `unique`, tratamento de erros do banco (`11000` → `409 Conflict`, `ValidationError` → `400`, `Logger` → `500`), cadastro em lote (`insertMany` com `ordered: false`) e persistência de `convidados` | [`aula21/`](./aula21) |
| **22** | 11/12/2026 | **CRUD: Leitura, Filtros e Paginação (`find`, `sort`, `skip`, `limit`, `select`)** | `find()`, `findById()` (com `404` e `isValidObjectId`), `findOne()`, filtros por `@Query()` e operadores MongoDB (`$eq`, `$gt`/`$gte`, `$lt`/`$lte`, `$in`, `$regex` com `$options: 'i'`), ordenação estável com desempate `_id`, paginação (`skip`/`limit`), projeção (`select`), `Promise.all` + `countDocuments`, ordem/campos dinâmicos (`?ordem`, `?campos`) e teto de `limite <= 50` | [`aula22/`](./aula22) |
| **23** | 14/12/2026 | **CRUD: Atualização (`findByIdAndUpdate`, `$set`, `$inc` e `runValidators`)** | Atualização parcial com `PATCH`, `findByIdAndUpdate`, `$set`, `{ new: true, runValidators: true }`, `updateProdutoSchema` (`.partial().omit({ codigo: true })`), operador atômico `$inc` com alerta no `Logger`, comparação `PUT` (`findOneAndReplace`) vs `PATCH`, baixa segura com `findOneAndUpdate` + `$gte` e transição condicional de status em `Pedidos` (`pendente` → `enviado`) | [`aula23/`](./aula23) |
| **24** | 15/12/2026 | **CRUD: Exclusão (`Hard Delete`, `Soft Delete` e Registros Órfãos)** | `findByIdAndDelete` com `@HttpCode(204)`, regras pré-exclusão (`404` inexistente, `403` `protegido: true`, `400` `estoque > 0`, `409` registro órfão via `pedidoModel.exists`), Soft Delete (`arquivar` com `ativo: false` + `excluidoEm` e `restaurar` com `$unset`), Hard vs Soft (LGPD), `GET /produtos/lixeira`, limpeza em lote (`deleteMany` > 30 dias) e soft delete em `Convidados` | [`aula24/`](./aula24) |
| **25** | 16/12/2026 | **Relacionamentos e Populate (`ObjectId`, `ref` e `populate()`)** | Documento embutido (`garantia`) vs referência (`ObjectId` + `ref: Fabricante.name`), recurso `Fabricantes`, validação Regex de ObjectId no Zod (`/^[a-f0-9]{24}$/i`), `populate()` completo vs população seletiva (`populate('fabricante', 'nome')`), cuidados (N+1, `MissingSchemaError`), `GET /fabricantes/:id/produtos`, validação `404` de fabricante existente e bloqueio `409` na exclusão | [`aula25/`](./aula25) |
| **26** | 17/12/2026 | **Middlewares do Mongoose (Hooks `pre`, `post` e `bcrypt`)** | Hooks `pre('save')` e `post('save')` no Schema (`function` vs arrow function), padronização automática de dados e geração de `slug`, hash irreversível com Salt usando `bcryptjs`, proteção contra "hash do hash" (`isModified('senha')`), dupla proteção de senha (`select: false` + remoção no `POST`), conferência com `.select('+senha')` + `bcrypt.compare()` e edição via `.save()` | [`aula26/`](./aula26) |

---

## 📚 Detalhamento de Cada Aula e Como Executar

### 🔹 [Aula 01 — Revisão Node.js e NPM](./aula01)
- **O que aprendemos:** Como o Node.js funciona por dentro (single-thread com Event Loop não-bloqueante), diferença entre leitura síncrona e assíncrona, prioridade de execução (`Síncrono` → `Microtask / Promise` → `Macrotask / setTimeout`), objetos globais do servidor (`process`, `os`) e gerenciamento de pacotes com `npm init`, `npm install dayjs` e scripts no `package.json`.
- **Estrutura e Arquivos:**
  - `bloco1/`: `sincrono.js`, `assincrono.js`, `ordem.js`, `desafio.js`
  - `bloco2/`: `ola.js`, `teste.js`
  - `bloco3/`: `index.js`, `natal.js` (cálculo de dias até o Natal com `dayjs`)
  - `bloco4/` *(Atividade Prática)*: `diagnostico.js` (relatório de hardware/SO), `provas.js` e `desafio-extra.js` (geração automática de relatório).
- **Como rodar:**
  ```bash
  cd aula01/bloco3
  npm install
  node natal.js

  cd ../bloco4
  npm install
  node diagnostico.js
  node provas.js
  ```

---

### 🔹 [Aula 02 — Módulos (CommonJS e ESM), `path` e `fs`](./aula02)
- **O que aprendemos:** Organização de código em múltiplos arquivos usando **CommonJS** (`require` / `module.exports`) e **ES Modules** (`import` / `export` com `"type": "module"`). Manipulação segura de caminhos entre sistemas operacionais com `path.join` e leitura/escrita de arquivos com `fs` (síncrono vs assíncrono moderno com `fs/promises` e Top-Level `await`).
- **Estrutura e Arquivos:**
  - `bloco2/exemplo1-cjs/` e `bloco2/exemplo2-esm/`: Calculadoras modulares nos dois padrões.
  - `bloco3/sincrono/` (`caminhos.js`, `fs-sincrono.js`) e `bloco3/moderno-esm/` (`fs-moderno.js`).
  - `bloco4/` *(Atividade "Organizador de Logs")*: `atividade-cjs/` e `desafio-esm/` (sistema que cria a pasta `logs/` automaticamente e acumula registros datados em `logs/system.log`).
- **Como rodar:**
  ```bash
  # Testar exemplo ESM moderno com fs/promises
  cd aula02/bloco3/moderno-esm
  node fs-moderno.js

  # Rodar a atividade Organizador de Logs (CommonJS e ESM)
  cd ../../bloco4/atividade-cjs
  node index.js

  cd ../desafio-esm
  node index.js
  ```

---

### 🔹 [Aula 03 — Streams e Buffers](./aula03)
- **O que aprendemos:** Como processar arquivos gigantescos sem estourar a memória RAM do servidor. Entendemos o que é um `Buffer` (dados binários em hexadecimal na memória) e usamos `fs.createReadStream`, `fs.createWriteStream`, `stream/promises` (`pipeline`), compressão `zlib.createGzip()` e leitura linha a linha com `readline`.
- **Estrutura e Arquivos:**
  - `bloco2/`: `buffer.js` e `misterio-buffer.js` (diferença entre ler com e sem `'utf8'`).
  - `bloco3/`: `gerar-log.js` (gera arquivo de 111 MB / 2 milhões de linhas), `ler.js` (chunks de 64 KB), `compactar-exemplo.js` e `linhas.js`.
  - `bloco4/` *(Atividade "O Caçador de Erros")*: `filtrar.js` (filtra 200.000 linhas de `ERROR` gastando apenas ~55 MB de RAM), `compactar.js` (gera `.gz`) e `comparar-memoria.js` (compara com `readFileSync`, que consome +340 MB de RAM).
- **Como rodar:**
  ```bash
  cd aula03/bloco4
  node gerar-log.js
  node filtrar.js
  node compactar.js
  node comparar-memoria.js
  ```

---

### 🔹 [Aula 04 — Tratamento de Exceções Global](./aula04)
- **O que aprendemos:** Como impedir que erros inesperados derrubem o servidor em produção. Uso de `try/catch` em funções síncronas e `async/await`, captura de erros extremos no processo (`process.on('uncaughtException')` e `process.on('unhandledRejection')`) e criação de um **Middleware Global de Erros** `(err, req, res, next)` no **Express** com gravação de histórico de falhas em arquivo de log.
- **Estrutura e Arquivos:**
  - `bloco2/`: `ler.js`, `ler-await.js`, `rede-seguranca.js`.
  - `bloco3/`: `app.js` (primeiro servidor Express) e `middleware-erro.js`.
  - `bloco4/` *(Atividade "O Servidor Imortal")*: `servidor-instavel.js` (código que cai), `servidor-imortal.js` (protegido com middleware global e log de erros), `servidor-esperto.js` (diferencia erro `404 ENOENT` de `500`) e `testar-10-erros.js`.
- **Como rodar:**
  ```bash
  cd aula04/bloco4
  npm install
  node servidor-esperto.js
  # Em outro terminal na mesma pasta, dispare a bateria de testes:
  node testar-10-erros.js
  ```

---

### 🔹 [Aula 05 — Variáveis de Ambiente e Configuração (`.env`)](./aula05)
- **O que aprendemos:** Por que jamais devemos deixar senhas, chaves de API (`API_KEY`) ou configurações fixas (*hardcoded*) no código-fonte. Uso de arquivos `.env`, pacote `dotenv`, proteção com `.gitignore`, documentação de variáveis com `.env.example`, criação de um módulo centralizador e validador (`config.js`) e uso da flag nativa moderna do Node.js `--env-file`.
- **Estrutura e Arquivos:**
  - `bloco2/`: `server.js` lendo `.env` com `dotenv`.
  - `bloco3/`: `valores-padrao.js` (conversão com `Number()` e fallback `||`), `config.js`, `usar-config.js` e `app-sem-dotenv.js`.
  - `bloco4/` *(Atividade "Operação Cofre Aberto")*: Refatoração de `cofre-aberto.js` para `app.js` + `config.js`, mascaramento de chave secreta no log (`sk_l****`) e alternância entre ambientes de desenvolvimento e produção.
- **Como rodar:**
  ```bash
  cd aula05/bloco4
  npm install
  node --env-file=.env.example app.js
  ```

---

### 🔹 [Aula 06 — Networking e Primeiro Servidor HTTP](./aula06)
- **O que aprendemos:** Fundamentos de redes para desenvolvedores Back-End (DNS, IP, `localhost`, Portas, diferenças entre TCP e UDP), anatomia de uma requisição e resposta HTTP (Headers, Body, Verbos `GET`, `POST`, `PUT`, `PATCH`, `DELETE` e famílias de Status Codes `2xx`, `3xx`, `4xx`, `5xx`). Construção de servidores do zero usando apenas o módulo nativo `http` do Node.js.
- **Estrutura e Arquivos:**
  - `bloco3/`: `servidor-texto.js` (`text/plain`), `servidor-json.js` (`application/json`), `servidor-html.js` (`text/html`) e `rotas-na-mao.js`.
  - `bloco4/` *(Atividade "O Servidor Sentinela")*: `sentinela.js` (logger de método/URL no terminal + rota `/status` `200` + fallback `404`) e `sentinela-livros.js` (rota `/livros` aceitando apenas `GET` `200` e barrando outros verbos com `405 Method Not Allowed` + header de segurança `X-Content-Type-Options: nosniff`).
- **Como rodar:**
  ```bash
  cd aula06/bloco4
  node sentinela-livros.js
  # Acesse no navegador ou Thunder Client:
  # GET  http://localhost:3000/status
  # GET  http://localhost:3000/livros
  # POST http://localhost:3000/livros (retorna 405)
  ```

---

### 🔹 [Aula 07 — Estrutura de Projeto e Fundamentos do NestJS](./aula07)
- **O que aprendemos:** Introdução ao **NestJS** e por que grandes empresas o utilizam (arquitetura padronizada em TypeScript inspirada no Angular). Entendemos a analogia da "Empresa Organizada":
  - `main.ts`: Ponto de entrada que inicia o servidor na porta `3000`.
  - `app.module.ts` (`@Module`): Departamento que organiza e conecta `controllers` e `providers`.
  - `app.controller.ts` (`@Controller`): Recepção que escuta as rotas HTTP e chama o especialista.
  - `app.service.ts` (`@Injectable`): Especialista onde fica a regra de negócio.
- **Estrutura e Arquivos:**
  - `bloco3/src-original/`: Arquivos originais do NestJS comentados linha por linha.
  - `bloco4/projeto-aula-07/` *(Atividade "O Arquiteto de Software")*: Configuração do prefixo global `@Controller('api')` retornando `'Servidor Nest.js Ativo'` em `GET /api` e rota extra `@Get('sobre')` em `GET /api/sobre`.
- **Como rodar:**
  ```bash
  cd aula07/bloco4/projeto-aula-07
  npm install
  npm run start:dev
  # Teste: GET http://localhost:3000/api e GET http://localhost:3000/api/sobre
  ```

---

### 🔹 [Aula 08 — Route Handlers (`GET` e `POST`)](./aula08)
- **O que aprendemos:** Criação de múltiplos Controllers com `nest g controller <nome> --no-spec`, leitura de parâmetros de busca opcionais na URL com `@Query()`, envio de dados no corpo da requisição com `@Post()` e `@Body()`, padronização do formato de entrada com classes **DTO (Data Transfer Object)** e personalização de código de status com `@HttpCode(204)`.
- **Estrutura e Arquivos:**
  - `bloco2/`: `ProdutosController` (`GET /produtos` e `GET /produtos/filtrar?categoria=moveis`).
  - `bloco3/`: `UsuariosController` + `CreateUsuarioDto` (`POST /usuarios` retornando `201 Created` e `POST /usuarios/sair` retornando `204 No Content`).
  - `bloco4/` *(Atividade "O Porteiro Digital")*: `ConvidadosController` + `CreateConvidadoDto` com lista em memória que cresce a cada `POST /convidados` e filtra por nome via `GET /convidados?nome=an`.
- **Como rodar:**
  ```bash
  cd aula08/bloco4
  npm install
  npm run start:dev
  # Teste no Thunder Client:
  # GET  http://localhost:3000/convidados
  # POST http://localhost:3000/convidados (Body JSON: {"nome": "Diana", "idade": 17})
  ```

---

### 🔹 [Aula 09 — Route Handlers (`PUT`, `PATCH` e `DELETE`)](./aula09)
- **O que aprendemos:** Construção de um **CRUD completo** separando responsabilidades entre `Controller` e `Service` (`nest g service convidados --no-spec`) com Injeção de Dependência no `constructor`. Captura de parâmetros de rota com `@Param('id')`, lançamento de erro `404` automático com `NotFoundException`, diferença prática entre substituição total (`@Put(':id')`) e atualização parcial (`@Patch(':id')` com campos opcionais `?` no `UpdateConvidadoDto`), remoção com `@Delete(':id')` (`@HttpCode(204)`) e padrão corporativo **Soft Delete** (`ativo: false` + rota `@Patch(':id/restaurar')`).
- **Estrutura e Arquivos:**
  - `bloco2/`: `ConvidadosController` + `ConvidadosService` (`findAll`, `findOne` com `NotFoundException` e `create`).
  - `bloco3/`: Implementação completa de `replace` (`PUT`), `update` (`PATCH`) e `remove` (`DELETE`).
  - `bloco4/` *(Atividade CRUD Completo + Desafio Soft Delete)*: Gabarito do CRUD e versão com exclusão lógica (`ativo: false`) e restauração de registros.
- **Como rodar:**
  ```bash
  cd aula09/bloco4
  npm install
  npm run start:dev
  # Rotas disponíveis:
  # GET    http://localhost:3000/convidados
  # GET    http://localhost:3000/convidados/1
  # POST   http://localhost:3000/convidados
  # PUT    http://localhost:3000/convidados/1
  # PATCH  http://localhost:3000/convidados/1
  # DELETE http://localhost:3000/convidados/2
  ```

---

### 🔹 [Aula 10 — Rotas Dinâmicas (`Params`, `Query` e `ParseIntPipe`)](./aula10)
- **O que aprendemos:** Aprofundamento em rotas dinâmicas no NestJS:
  - Diferença entre **Route Params** (`/livros/:id` — identifica um recurso obrigatório) e **Query Params** (`/livros?autor=machado&ano=1899` — filtra ou ordena uma listagem).
  - Uso do **`ParseIntPipe`** (`@Param('id', ParseIntPipe) id: number`) para validar e converter automaticamente o parâmetro da URL para número (ou barrar textos inválidos como `/livros/abc` com `400 Bad Request` antes mesmo de entrar no método).
  - Construção de **Rotas Aninhadas** (`/pedidos/:pedidoId/itens/:itemId` e `/livros/autores/:autorId/livros/:livroId`) validando a hierarquia entre o recurso Pai e o recurso Filho.
- **Estrutura e Arquivos:**
  - `bloco2/`: `LivrosController` com `ParseIntPipe` e múltiplos filtros `@Query('autor')` e `@Query('ano')`.
  - `bloco3/`: `PedidosController` demonstrando rotas aninhadas com dois parâmetros validados (`:pedidoId` e `:itemId`).
  - `bloco4/` *(Atividade "A Biblioteca Digital")*: Acervo completo com busca por ID validada, filtros combinados de autor/ano e rota aninhada de livros por autor (`/livros/autores/:autorId/livros/:livroId`).
- **Como rodar:**
  ```bash
  cd aula10/bloco4
  npm install
  npm run start:dev
  # Testes principais:
  # GET http://localhost:3000/livros/1                        -> 200 OK
  # GET http://localhost:3000/livros/abc                      -> 400 Bad Request (ParseIntPipe)
  # GET http://localhost:3000/livros/99                       -> 404 Not Found
  # GET http://localhost:3000/livros?autor=machado&ano=1899   -> 200 OK (Filtro combinado)
  # GET http://localhost:3000/livros/autores/10/livros/1      -> 200 OK (Rota aninhada)
  ```

---

### 🔹 [Aula 11 — Upload de Imagens e Mídia (`Multer` e `FileInterceptor`)](./aula11)
- **O que aprendemos:** Como receber, validar, salvar e servir arquivos de mídia (imagens `.jpg` e `.png`) no NestJS:
  - Por que guardamos arquivos físicos em disco/nuvem (`uploads/` ou S3) e salvamos apenas o caminho (`/uploads/arquivo.png`) no banco de dados.
  - Como funciona o protocolo **`multipart/form-data`** e suas divisões por `boundary`.
  - Recepção de arquivos com **`@UseInterceptors(FileInterceptor('file'))`** e **`@UploadedFile()`** usando a tipagem `@types/multer` (`Express.Multer.File`).
  - Gravação em disco com **`diskStorage`** e geração de nomes únicos seguros com **`randomUUID()`** (`node:crypto`) + **`extname()`** (`node:path`) para evitar sobrescrita de arquivos.
  - Validação de segurança com **`ParseFilePipe`**, **`MaxFileSizeValidator`** (limite de 2 MB contra ataques DoS) e **`FileTypeValidator`** (`/(jpeg|png)$/`).
  - Exposição pública da pasta `uploads` no navegador com **`NestExpressApplication`** e **`app.useStaticAssets('uploads', { prefix: '/uploads' })`** no `main.ts`.
- **Estrutura e Arquivos:**
  - `bloco2/`: `MediaController` básico recebendo o arquivo via `FileInterceptor('file')` e retornando `{ nome, tipo, tamanho }`.
  - `bloco3/`: `MediaController` completo com `diskStorage`, `randomUUID`, `ParseFilePipe` (2 MB, `jpeg|png`) e `main.ts` servindo `/uploads`.
  - `bloco4/` *(Atividade "O Avatar do Usuário" + Desafio Extra "A Foto do Convidado")*: Upload de avatar em `POST /media/upload` e vinculação de foto ao cadastro de convidados em `POST /convidados/:id/foto` (exibindo o campo `foto` no `GET /convidados/:id`).
- **Como rodar:**
  ```bash
  cd aula11/bloco4
  npm install
  npm run start:dev
  # Testes no Thunder Client (Aba Body -> Form -> marcar [x] Files -> campo 'file'):
  # POST http://localhost:3000/media/upload        (file = imagem.png) -> 201 {"url": "/uploads/<uuid>.png"}
  # POST http://localhost:3000/media/upload        (file = nota.txt)   -> 400 Bad Request (Validation failed)
  # GET  http://localhost:3000/uploads/<uuid>.png  (No navegador)      -> 200 OK (Abre a imagem!)
  # POST http://localhost:3000/convidados/1/foto   (file = imagem.png) -> 201 Created (Atualiza foto da Ana)
  # GET  http://localhost:3000/convidados/1                            -> 200 OK (Mostra convidado com campo foto)
  ```

---

### 🔹 [Aula 12 — Request e Response Avançados (`Headers` e `Cookies`)](./aula12)
- **O que aprendemos:** Como ler e manipular metadados invisíveis que viajam junto com as requisições e respostas HTTP:
  - Diferença entre **`Body`** (o conteúdo da encomenda), **`Headers`** (a etiqueta externa com metadados e credenciais) e **`Cookies`** (o bilhete que dá memória ao protocolo HTTP *stateless*).
  - Leitura de cabeçalhos e metadados do cliente com **`@Headers('user-agent')`**, **`@Headers()`** e **`@Ip()`**.
  - Definição de cabeçalhos na resposta: valores fixos com o decorator **`@Header('Cache-Control', 'max-age=60')`** vs. valores calculados dinamicamente com **`@Res({ passthrough: true })`** e `res.setHeader('X-Total-Count', lista.length)` ou `res.setHeader('Location', ...)`.
  - Criação de **Cookies seguros** com `res.cookie()` configurando as flags de proteção **`httpOnly: true`** (contra XSS), **`secure: true`** (HTTPS), **`sameSite: 'strict'`** (contra CSRF) e **`maxAge`**.
  - Proteção de rotas por chave de API no header (**`x-api-key`**) lançando **`UnauthorizedException`** (`401 Unauthorized`).
- **Estrutura e Arquivos:**
  - `bloco2/`: `InfoController` lendo `user-agent`, IP (`GET /info`) e todos os headers (`GET /info/todos`).
  - `bloco3/`: `ConvidadosController` com `@Header` (`Cache-Control`) e `@Res({ passthrough: true })` (`X-Total-Count`), além de `InfoController` com login via Cookie seguro (`POST /info/login`) e rota protegida (`GET /info/secreto`).
  - `bloco4/` *(Atividade "A Rota Secreta" + Desafio Extra)*: Proteção de `GET /info/secreto` com `x-api-key: SENAI-2026`, contador de visitas persistido em cookie (`GET /info/visitas`) e API de convidados devolvendo os headers `X-Total-Count` no `GET /convidados` e `Location: /convidados/<id>` no `POST /convidados`.
- **Como rodar:**
  ```bash
  cd aula12/bloco4
  npm install
  npm run start:dev
  # Testes principais no Thunder Client:
  # GET  http://localhost:3000/info          -> 200 OK (Mostra user-agent e ip)
  # GET  http://localhost:3000/info/secreto  -> 401 Unauthorized (Sem header x-api-key)
  # GET  http://localhost:3000/info/secreto  -> 200 OK (Com Header x-api-key: SENAI-2026)
  # GET  http://localhost:3000/info/visitas  -> 200 OK (Incrementa contador no cookie a cada chamada)
  # GET  http://localhost:3000/convidados    -> 200 OK (Veja o header X-Total-Count na aba Headers da resposta)
  # POST http://localhost:3000/convidados    -> 201 Created (Veja o header Location: /convidados/3 na resposta)
  ```

---

### 🔹 [Aula 13 — Middlewares e Interceptação (`NestMiddleware` e `next()`)](./aula13)
- **O que aprendemos:** Como criar e configurar "pedágios" (**Middlewares**) que executam antes das rotas do Controller:
  - A ordem oficial de execução no NestJS: **1º `Middleware`** → **2º `Guard`** → **3º `Interceptor`** → **4º `Pipe`** → **5º `Route Handler`**.
  - Criação de middlewares com o Nest CLI (`nest g mi <nome> --no-spec`) implementando a interface **`NestMiddleware`** e o método `use(req, res, next)`.
  - Construção do **`LoggerMiddleware`** medindo o tempo de resposta em milissegundos com `Date.now()` e `res.on('finish', ...)` antes de liberar a passagem com **`next()`**.
  - O que acontece quando esquecemos de chamar `next()` (a requisição fica pendurada em *Processing...* até sofrer *timeout*).
  - Registro de middlewares no `AppModule` implementando **`NestModule`** e o método **`configure(consumer: MiddlewareConsumer)`**:
    - Globalmente em todas as rotas: `.forRoutes('*')`;
    - Apenas em um Controller específico: `.forRoutes(AdminController)`;
    - Apenas em verbos e caminhos específicos: `.forRoutes({ path: 'convidados', method: RequestMethod.POST }, ...)`.
- **Estrutura e Arquivos:**
  - `bloco2/`: `LoggerMiddleware` aplicado globalmente (`forRoutes('*')`) registrando método, URL, status e tempo (`ms`) no terminal.
  - `bloco3/`: `SupervisorMiddleware` barrando quem não envia o header `x-user-role: supervisor` com `403 Forbidden`, aplicado exclusivamente ao `AdminController` (`/admin` e `/admin/relatorio`).
  - `bloco4/` *(Atividade "A Área do Supervisor" + Desafio Extra "Chave para Escrever")*: Combinação do `LoggerMiddleware` (`'*'`), `SupervisorMiddleware` (`AdminController`) e `ApiKeyMiddleware` (exigindo `x-api-key: SENAI-2026` apenas nas rotas de escrita `POST`, `PUT`, `PATCH`, `DELETE` de `/convidados` e em `GET /info/secreto`, mantendo `GET /convidados` livre).
- **Como rodar:**
  ```bash
  cd aula13/bloco4
  npm install
  npm run start:dev
  # Testes principais no Thunder Client:
  # GET    http://localhost:3000/convidados       -> 200 OK (Livre + log no terminal: GET /convidados 200 3ms)
  # GET    http://localhost:3000/admin            -> 403 Forbidden (Sem header x-user-role)
  # GET    http://localhost:3000/admin            -> 200 OK (Com Header x-user-role: supervisor)
  # GET    http://localhost:3000/admin/relatorio  -> 200 OK (Com Header x-user-role: supervisor)
  # POST   http://localhost:3000/convidados       -> 401 Unauthorized (Sem header x-api-key)
  # POST   http://localhost:3000/convidados       -> 201 Created (Com Header x-api-key: SENAI-2026)
  # DELETE http://localhost:3000/convidados/2     -> 204 No Content (Com Header x-api-key: SENAI-2026)
  ```

---

### 🔹 [Aula 14 — Serverless Functions e Edge Runtime](./aula14)
- **O que aprendemos:** Como escolher e programar arquiteturas modernas de execução Back-End na nuvem:
  - Comparação entre os 3 modelos: **Servidor Tradicional** (máquina sempre ligada 24h), **Serverless Functions** (acorda sob demanda e cobra por execução — AWS Lambda / Vercel) e **Edge Runtime** (código ultraleve replicado na borda, perto do usuário — Cloudflare Workers / Vercel Edge).
  - O que é ***Cold Start*** (1ª requisição fria subindo ambiente e carregando código) vs. ***Warm*** (requisições seguintes rápidas) e como reduzi-lo mantendo pacotes leves.
  - Criação de uma função **Serverless** baseada em arquivo (`api/livro-do-dia.js`, sem NestJS e sem `app.listen()`) e de uma função **Edge** (`export const config = { runtime: 'edge' }` usando Web APIs `Request` / `Response.json()`, sem `fs`).
  - Medição de latência **TTFB (*Time To First Byte*)** via `curl` (`%{time_starttransfer}`) e critérios práticos para escolher o modelo certo para cada tarefa.
- **Estrutura e Arquivos:**
  - `bloco2/`: `simulador-cold-start.js` (simulação didática no terminal comparando 1ª chamada fria ~920 ms vs. chamadas quentes ~20 ms).
  - `bloco3/`: `api/livro-do-dia.js` (Serverless), `api/ola-edge.js` (Edge com `x-vercel-ip-country`) e `rodar-local.js` (executor local em Node.js puro na porta `3001`).
  - `bloco4/serverless-aula14/` *(Atividade "Latência e Escolhas" + Desafio Extra "Publicar de Verdade")*: Projeto completo pronto para testar localmente com `node rodar-local.js` ou publicar na Vercel com `npx vercel`, incluindo `api/livro-do-dia-edge.js` (versão Edge), `medir-ttfb.js` e `RESPOSTA_ATIVIDADE.md`.
- **Como rodar:**
  ```bash
  # Testar o simulador de Cold Start (Bloco 2):
  cd aula14/bloco2
  node simulador-cold-start.js

  # Rodar as funções Serverless e Edge localmente (Bloco 4 - porta 3001):
  cd ../bloco4/serverless-aula14
  node rodar-local.js

  # Em outro terminal, medir o TTFB com curl.exe (ou rodar node medir-ttfb.js):
  curl.exe -o nul -s -w "%{time_starttransfer}\n" http://localhost:3001/api/livro-do-dia
  curl.exe -H "x-vercel-ip-country: BR" http://localhost:3001/api/ola-edge
  ```

---

### 🔹 [Aula 15 — Tratamento de Erros e Status Codes (`HttpException` e `ExceptionFilter`)](./aula15)
- **O que aprendemos:** Como devolver erros claros, seguros e padronizados em toda a API NestJS:
  - O "semáforo" dos status HTTP: **`2xx`** (sucesso: `200`, `201`, `204`), **`4xx`** (erro do cliente: `400`, `401`, `403`, `404`, `409`) e **`5xx`** (erro inesperado do servidor: `500`).
  - Lançamento correto das exceções do NestJS usando **`throw`** (nunca `return`): `BadRequestException` (`400`), `UnauthorizedException` (`401`), `ForbiddenException` (`403`), `NotFoundException` (`404`), `ConflictException` (`409`) e `InternalServerErrorException` (`500`).
  - Separação entre os dois públicos de um erro técnico: gravar o `stack` completo no servidor com **`Logger`** do NestJS e responder ao usuário apenas uma mensagem clara e segura (sem vazar detalhes internos).
  - Padronização global de erros com **`ExceptionFilter`** (`nest g filter http-error --no-spec`), **`@Catch(HttpException)`** e **`app.useGlobalFilters(new HttpErrorFilter())`** no `main.ts`, garantindo que todo erro retorne `statusCode`, `message`, `timestamp` e `path`.
- **Estrutura e Arquivos:**
  - `bloco2/`: `ProdutosController` lançando `BadRequestException` (`400`) e `NotFoundException` (`404`) com a resposta padrão do NestJS.
  - `bloco3/`: `ProdutosController` com simulação de erro técnico em `GET /produtos/:id/frete` usando `Logger` + `500`, e `HttpErrorFilter` ligado globalmente no `main.ts`.
  - `bloco4/` *(Atividade "Produtos com Erros Claros" + Desafio Extra "Revisar os Convidados")*: `ProdutosController` + `HttpErrorFilter` global + `ConvidadosController`/`ConvidadosService` revisados com validação `400`, bloqueio de e-mail duplicado com **`409 Conflict`** (`ConflictException`) e auditoria de exclusões com **`Logger`**.
- **Como rodar:**
  ```bash
  cd aula15/bloco4
  npm install
  npm run start:dev
  # Testes principais no Thunder Client:
  # GET    http://localhost:3000/produtos/1        -> 200 OK
  # GET    http://localhost:3000/produtos/abc      -> 400 Bad Request (com timestamp e path)
  # GET    http://localhost:3000/produtos/99       -> 404 Not Found (com timestamp e path)
  # GET    http://localhost:3000/produtos/3/frete  -> 500 Internal Server Error (stack vai só para o terminal!)
  # POST   http://localhost:3000/convidados        -> 409 Conflict (se repetir o e-mail "ana@email.com")
  # DELETE http://localhost:3000/convidados/2      -> 204 No Content (registra remoção com Logger no terminal)
  ```

---

### 🔹 [Aula 16 — Validação de Dados com Zod (`z.object` e `ZodValidationPipe`)](./aula16)
- **O que aprendemos:** Como barrar dados inválidos na porta de entrada da API em tempo de execução usando **Zod** e um **Pipe** personalizado no NestJS:
  - Por que classes DTO do TypeScript sozinhas não validam nada em produção (os tipos somem quando o código roda).
  - Construção de schemas com **`z.object()`**, regras de validação (`z.string().min().email()`, `z.number().int().min().max()`, `z.enum(['TI', 'RH', 'Vendas'])`, `.regex()`, `.optional()`, `.partial()` e `.strict()`) e geração automática de tipos TypeScript com **`z.infer<typeof schema>`**.
  - Uso do **`.safeParse()`** para coletar todos os erros de uma vez (`path`, `code`, `message`) sem quebrar o servidor.
  - Criação do **`ZodValidationPipe`** implementando `PipeTransform` e devolvendo `400 Bad Request` com a lista de mensagens por campo.
  - Diferença entre aplicar `@UsePipes(new ZodValidationPipe(...))` no `@Post()` vs. `@Body(new ZodValidationPipe(schema.partial()))` em rotas com `:id` (`@Put(':id')` e `@Patch(':id')`).
- **Estrutura e Arquivos:**
  - `bloco2/`: `testar-schema.mjs` (execução isolada de `convidadoSchema.safeParse(...)` direto no Node.js).
  - `bloco3/`: `ZodValidationPipe` aplicado em `POST /convidados` e `PATCH /convidados/:id` (com `convidadoSchema.partial()`).
  - `bloco4/` *(Atividade "O Validador de RH" + Desafio Extra "Convidados Validados")*: `FuncionariosController` com `funcionarioSchema` (`nome`, `email`, `idade` 18–65, `departamento` `TI|RH|Vendas` e regra de senha forte com `.regex(/[0-9]/)`) + `ConvidadosController` validado em `POST`, `PUT` e `PATCH`.
- **Como rodar:**
  ```bash
  # Testar o schema isolado com safeParse (Bloco 2):
  cd aula16/bloco2
  npm install
  node testar-schema.mjs

  # Rodar a API completa da Atividade RH + Convidados Validados (Bloco 4):
  cd ../bloco4
  npm install
  npm run start:dev
  # Testes principais no Thunder Client (Body -> JSON):
  # POST  http://localhost:3000/funcionarios  {"nome":"Bia","idade":17,"departamento":"Mkt"} -> 400 (3 erros listados!)
  # POST  http://localhost:3000/funcionarios  {"nome":"Beatriz Silva","email":"bia@senai.br","idade":24,"departamento":"TI","senha":"segura123"} -> 201 Created
  # POST  http://localhost:3000/convidados    {} -> 400 Bad Request
  # PATCH http://localhost:3000/convidados/1  {"idade":29} -> 200 OK (validação parcial com .partial())
  ```

---

### 🔹 [Aula 17 — Documentação com Swagger (`/docs`) · Checkpoint 1](./aula17)
- **O que aprendemos:** Como gerar documentação interativa e sempre atualizada (padrão **OpenAPI / Swagger**) diretamente a partir do código NestJS e consolidar a entrega do **Checkpoint 1** (API completa em memória):
  - Instalação e configuração do **`@nestjs/swagger`** no `main.ts` (sempre antes do `app.listen()`!) com **`DocumentBuilder`** e **`SwaggerModule.setup('docs', app, documento)`**.
  - Organização e descrição de rotas com **`@ApiTags()`**, **`@ApiOperation()`**, **`@ApiResponse()`**, **`@ApiQuery()`** e **`@ApiParam()`**.
  - Documentação de campos de entrada com classes **`@ApiProperty()`** / **`@ApiPropertyOptional()`** (`ConvidadoDoc` e `UpdateConvidadoDoc`) vinculadas via **`@ApiBody({ type: ConvidadoDoc })`** para funcionar perfeitamente junto com a validação em runtime do **Zod**.
  - Teste direto pelo navegador via **`Try it out` → `Execute`** e preparação do cadeado de autenticação com **`.addBearerAuth()`** e **`@ApiBearerAuth()`**.
  - Consolidação do **Checkpoint 1** reunindo CRUD completo em memória, `ParseIntPipe` + `@Query`, `HttpErrorFilter` global, `ZodValidationPipe` e Swagger em `/docs`.
- **Estrutura e Arquivos:**
  - `bloco2/`: Configuração inicial do Swagger (`API Convidados`), `ConvidadoDoc` e cadeado `@ApiBearerAuth()` no `DELETE /convidados/:id`.
  - `bloco3/` *(Atividade "A Biblioteca API")*: Documentação completa em `/docs` (`Biblioteca API` v1.0) com tags `livros` e `convidados` prontas para `Try it out`.
  - `bloco4/` *(Gabarito Completo do Checkpoint 1)*: Projeto completo em memória unindo CRUD de convidados, acervo de livros, `ParseIntPipe`, filtros `@Query`, `HttpErrorFilter` global, `ZodValidationPipe` (`POST`, `PUT` e `PATCH .partial()`) e Swagger em `/docs`.
- **Como rodar:**
  ```bash
  cd aula17/bloco4
  npm install
  npm run start:dev
  # Abra o cardápio interativo no navegador:
  # http://localhost:3000/docs
  # Use o botão "Try it out" -> "Execute" nas tags "livros" e "convidados"!
  ```

---

### 🔹 [Aula 18 — Integração Node + MongoDB com Segurança (Atlas e `.env`)](./aula18)
- **O que aprendemos:** Como criar nosso primeiro banco de dados NoSQL na nuvem com segurança e conectá-lo ao Node.js:
  - Diferença entre bancos relacionais (**SQL** — tabelas com colunas fixas e `JOIN`) e bancos de documentos (**MongoDB** — coleções, documentos flexíveis, **BSON** e `_id` gerado automaticamente como **`ObjectId`**).
  - Configuração do **MongoDB Atlas** (cluster gratuito M0 em São Paulo) e visualização/inserção de documentos no **MongoDB Compass**.
  - As **três trancas de segurança**: usuário com privilégio mínimo (`readWrite`, nunca `Admin`), liberação restrita de IP (*Network Access*) e guarda da `MONGODB_URI` no arquivo **`.env`** protegido pelo **`.gitignore`** (mantendo `.env.example` como molde no GitHub).
  - Conexão via Node.js com o driver oficial **`mongodb`** (`MongoClient`), flag nativa **`node --env-file=.env`**, inserção (`insertOne`), listagem (`find().toArray()`), filtros (`find({ categoria: 'EPI' })`) e contagem (`countDocuments()`).
- **Estrutura e Arquivos:**
  - `bloco2/`: `produtos-iniciais.json` (3 documentos prontos para inserir no banco `loja` / coleção `produtos` pelo MongoDB Compass).
  - `bloco3/`: `listar.js`, `.env.example`, `.gitignore` e `package.json` (`"type": "module"` + `mongodb`).
  - `bloco4/mongo-aula18/` *(Atividade "O Primeiro Banco" + Desafio Extra "Busca, Contagem e Usuário Somente Leitura")*: `listar.js`, `buscar-e-contar.js` (filtro `EPI` + `countDocuments()`) e `testar-somente-leitura.js` (demonstração prática de privilégio mínimo com usuário `read`).
- **Como rodar:**
  ```bash
  cd aula18/bloco4/mongo-aula18
  npm install
  # Copie .env.example para .env e preencha sua MONGODB_URI do MongoDB Atlas, depois rode:
  node --env-file=.env listar.js
  node --env-file=.env buscar-e-contar.js
  node --env-file=.env testar-somente-leitura.js
  ```

---

### 🔹 [Aula 19 — Introdução ao Mongoose ODM (`@nestjs/mongoose` e `ConfigModule`)](./aula19)
- **O que aprendemos:** Como conectar uma API **NestJS** ao **MongoDB Atlas** de forma profissional e resiliente:
  - O papel do **Mongoose (ODM — *Object Document Mapper*)** como "tradutor" entre objetos TypeScript e documentos BSON (com seus 3 pilares: Schemas, validação e API de CRUD).
  - Leitura de variáveis de ambiente no NestJS com **`@nestjs/config`** (`ConfigModule.forRoot({ isGlobal: true })` + `ConfigService`).
  - Conexão assíncrona segura via **`MongooseModule.forRootAsync`** com `inject: [ConfigService]`, abrindo um **pool único de conexões** reaproveitado por todas as requisições (jamais abrindo conexão dentro do Service!).
  - Monitoramento da saúde do banco com **`onConnectionCreate`** (eventos `connected`, `disconnected` e `reconnected`) e rota de *health check* **`GET /saude`** usando **`@InjectConnection()`** (`connection.readyState === 1`).
  - Prévia da primeira consulta assíncrona no Service com **`@InjectModel('Produto')`** e `.find().exec()`.
- **Estrutura e Arquivos:**
  - `bloco3/`: `AppModule` configurado com `ConfigModule`, `MongooseModule.forRootAsync`, `onConnectionCreate` e prévia `ProdutosController`/`ProdutosService` (`GET /produtos`), além de `.env.example` e `.gitignore`.
  - `bloco4/` *(Atividade "A API Conectada" + Desafio Extra "Status do Banco")*: Projeto NestJS completo com `GET /produtos` (lendo a coleção `produtos` do Atlas) e `GET /saude` (`{ banco: 'ok' | 'fora', readyState }`).
- **Como rodar:**
  ```bash
  cd aula19/bloco4
  npm install
  # Copie .env.example para .env e preencha sua DATABASE_URL do MongoDB Atlas, depois rode:
  npm run start:dev
  # Confira no terminal: "✅ MongoDB conectado"
  # Testes no navegador ou Thunder Client:
  # GET http://localhost:3000/saude     -> 200 {"banco": "ok", "readyState": 1}
  # GET http://localhost:3000/produtos  -> 200 [ { "_id": "65f...", "nome": "Furadeira", ... } ]
  ```

---

### 🔹 [Aula 20 — Schemas e Models com Mongoose (`@Schema`, `@Prop` e `forFeature`)](./aula20)
- **O que aprendemos:** Como modelar documentos de forma profissional e tipada no NestJS + Mongoose:
  - Diferença entre **`Schema`** (a planta baixa com campos e regras), **`Model`** (a fábrica que executa `find`, `create`, `update` e `delete`) e **`Documento`** (cada registro salvo na coleção).
  - Construção de Schemas com **`@Schema({ timestamps: true })`** (`createdAt` e `updatedAt` automáticos), **`@Prop(...)`** (`required`, `min`, `max`, `enum`, `default`, `trim`, `unique`, `uppercase`, `type: [String]` para arrays e `Date` condicional) e **`SchemaFactory.createForClass(Produto)`**.
  - Diferença entre **`MongooseModule.forRootAsync`** (conexão global única no `AppModule`) e **`MongooseModule.forFeature`** (registro de Models específicos dentro de cada módulo, como `ProdutosModule`).
  - Injeção tipada do Model com **`@InjectModel(Produto.name)`** (`private produtoModel: Model<Produto>`) e pluralização automática da coleção (`'Produto'` → `produtos`).
- **Estrutura e Arquivos:**
  - `bloco2/`: `produto.schema.ts` com o Schema inicial (`nome`, `preco`, `categoria` e `timestamps: true`).
  - `bloco3/`: `ProdutosModule` usando `MongooseModule.forFeature`, `ProdutosService` com `@InjectModel(Produto.name)` e `ProdutosController` (`GET /produtos`).
  - `bloco4/` *(Atividade "O Produto Industrial" + Desafio Extra "Mais Regras")*: `ProdutoSchema` completo com os 5 campos principais (`nome`, `preco`, `categoria`, `estoque`, `ativo`) + regras extras (`codigo` `unique`/`uppercase`, `tags: [String]`, `validade: Date` obrigatória para EPI e mensagem personalizada em `min`) + `produtos-iniciais.json` pronto para o Compass.
- **Como rodar:**
  ```bash
  cd aula20/bloco4
  npm install
  # Copie .env.example para .env e preencha sua DATABASE_URL do Atlas (terminando em /loja).
  # Importe produtos-iniciais.json na coleção 'produtos' pelo Compass e rode:
  npm run start:dev
  # Teste: GET http://localhost:3000/produtos -> 200 OK com os documentos reais do banco!
  ```

---

### 🔹 [Aula 21 — CRUD: Criação (`POST`, `201`, `Location` e Erros Tratados)](./aula21)
- **O que aprendemos:** Como gravar documentos no MongoDB via API REST no NestJS com validação de entrada, boas práticas HTTP e tratamento completo de erros do banco:
  - As **6 etapas da jornada do dado no `POST`**: Controller → `ZodValidationPipe` (`400`) → Service (`create()`) → Schema do Mongoose → MongoDB (gravação + geração do `_id`) → Controller (`201 Created` + header `Location`).
  - Gravação assíncrona com **`await this.produtoModel.create(dados)`** e alternativa em duas etapas com **`new this.produtoModel(dados)` + `.save()`** (quando precisamos transformar campos antes de persistir).
  - Boas práticas REST na criação: status **`201 Created`**, retorno do documento com `_id` e `createdAt`, e cabeçalho **`Location: /produtos/<_id>`** via `@Res({ passthrough: true })`.
  - Por que **`POST` não é idempotente**, proteção com índice **`unique`** (`codigo`) e tratamento de erros no Service com `try / catch` e `Logger`: **`erro.code === 11000` → `409 Conflict`**, **`ValidationError` → `400 Bad Request`** e falhas inesperadas → **`500 Internal Server Error`** sem vazar stack trace.
  - Cadastro em lote com **`insertMany(lista, { ordered: false })`** (`POST /produtos/lote`) e migração do módulo **`Convidados`** para persistência real no MongoDB.
- **Estrutura e Arquivos:**
  - `bloco2/`: Projeto NestJS com `POST /produtos` (e `POST /produtos/com-save`), `ZodValidationPipe`, `produtoSchema` + `CreateProdutoDto` (`z.infer`), `201 Created` e header `Location`.
  - `bloco3/`: Evolução do `ProdutosService` com `try / catch`, `Logger` e tradução de erros `11000` (`409`), `ValidationError` (`400`) e inesperados (`500`).
  - `bloco4/` *(Atividade "O Cadastro no Banco" + Desafio Extra "Cadastro em Lote e Convidados no Banco")*: Projeto completo com `POST /produtos`, `GET /produtos`, `POST /produtos/lote` (`insertMany` com `{ ordered: false }`) e módulo `Convidados` persistido no MongoDB (`POST /convidados`, `GET /convidados`).
- **Como rodar:**
  ```bash
  cd aula21/bloco4
  npm install
  # Copie .env.example para .env e preencha sua DATABASE_URL do Atlas (terminando em /loja), depois rode:
  npm run start:dev
  # Testes no Thunder Client:
  # POST http://localhost:3000/produtos       -> 201 Created + header Location: /produtos/<_id>
  # Reenviar o mesmo "codigo"                 -> 409 Conflict ("Código já cadastrado")
  # Enviar "preco": -5                        -> 400 Bad Request (Zod)
  # POST http://localhost:3000/produtos/lote  -> 201 Created { "criados": N }
  # POST http://localhost:3000/convidados     -> 201 Created + header Location: /convidados/<_id>
  ```

---

### 🔹 [Aula 22 — CRUD: Leitura, Filtros e Paginação (`find`, `sort`, `skip`, `limit` e `select`)](./aula22)
- **O que aprendemos:** Como construir consultas eficientes e escaláveis no MongoDB com NestJS + Mongoose:
  - Os 3 métodos fundamentais de leitura: **`find(filtro)`** (lista), **`findById(id)`** (documento único com `404 NotFoundException` e proteção `isValidObjectId` contra `CastError`) e **`findOne({ codigo })`** (busca por campo único).
  - Filtros dinâmicos via **`@Query()`** e os principais operadores de consulta do MongoDB: igualdade (`$eq`), faixa numérica (`$gt`, `$gte`, `$lt`, `$lte` sempre convertendo com `Number()`), lista (`$in`) e busca textual parcial case-insensitive (**`$regex`** com **`$options: 'i'`**).
  - Ordenação estável com **`.sort({ preco: 1, _id: 1 })`** (desempate por `_id`), paginação com **`.skip((pagina - 1) * limite).limit(limite)`**, projeção de campos com **`.select('nome preco categoria')`** ou exclusão **`.select('-__v')`**.
  - Retorno de metadados paginados (`{ pagina, limite, total, paginas, itens }`) executando `find` e `countDocuments(filtro)` em paralelo com **`Promise.all`**.
  - Controles avançados escolhidos pelo cliente: ordenação dinâmica (`?ordem=preco` ou `?ordem=-preco`), projeção dinâmica (`?campos=nome,preco`) e trava de teto máximo de **50 itens por página** (`Math.min(limite, 50)`).
- **Estrutura e Arquivos:**
  - `bloco2/`: `find`, `findById`, `findOne` (`GET /produtos/codigo/:codigo`), filtros da URL (`categoria`, `categorias`, `busca`, `precoMin`, `precoMax`, `emEstoque`) + `produtos-catalogo.json` com 10 produtos prontos.
  - `bloco3/`: Paginação completa com `sort`, `skip`, `limit`, `select('-__v')`, `Promise.all` + `countDocuments` e rota didática `GET /produtos/resumo` usando `.select('nome preco categoria')`.
  - `bloco4/` *(Atividade "O Catálogo Paginado" + Desafio Extra "Ordem Escolhida pelo Cliente")*: Projeto completo com `?categoria`, `?busca`, `?precoMax`, `?pagina`, `?limite` (teto 50), `?ordem`, `?campos`, `GET /produtos/:id`, `GET /produtos/codigo/:codigo` e `produtos-catalogo.json`.
- **Como rodar:**
  ```bash
  cd aula22/bloco4
  npm install
  # Copie .env.example para .env e preencha sua DATABASE_URL do Atlas (terminando em /loja).
  # Importe produtos-catalogo.json na coleção 'produtos' pelo Compass (ou via POST /produtos/lote) e rode:
  npm run start:dev
  # Testes no Thunder Client:
  # GET http://localhost:3000/produtos?pagina=2&limite=5                          -> 200 { pagina: 2, limite: 5, total: 10, paginas: 2, itens: [...] }
  # GET http://localhost:3000/produtos?categoria=EPI&busca=luva&precoMax=50       -> 200 filtrado com $regex e $lte
  # GET http://localhost:3000/produtos?ordem=-preco&campos=nome,preco&limite=3    -> 200 ordenado decrescente com projeção
  # GET http://localhost:3000/produtos?limite=100000                              -> 200 travado no teto limite: 50
  # GET http://localhost:3000/produtos/<_id>                                      -> 200 (ou 404 se inexistente / 400 se ID inválido)
  ```

---

### 🔹 [Aula 23 — CRUD: Atualização (`findByIdAndUpdate`, `$set`, `$inc` e `runValidators`)](./aula23)
- **O que aprendemos:** Como atualizar documentos no MongoDB de forma segura, atômica e validada no NestJS + Mongoose:
  - Atualização parcial com **`PATCH`** e **`findByIdAndUpdate(id, { $set: dados }, { new: true, runValidators: true })`**: `new: true` devolve o documento já atualizado e `runValidators: true` garante que regras do Schema (`min`, `enum`) também rodem na edição.
  - Proteção de campos imutáveis (`_id`, `codigo`, `createdAt`, `__v`) com **`produtoSchema.partial().omit({ codigo: true })`** no Zod.
  - Movimentação atômica de estoque com **`$inc`** (`PATCH /produtos/:id/estoque`) e alerta automático via **`Logger.warn`** quando o estoque ficar abaixo de 5 unidades.
  - Diferença prática entre **`PUT`** (`findOneAndReplace` + schema completo, sobrescrevendo o documento inteiro) e **`PATCH`** (`findByIdAndUpdate` + `$set`, alterando apenas os campos enviados).
  - Atualizações condicionais atômicas com **`findOneAndUpdate`**: baixa de estoque segura (`{ _id: id, estoque: { $gte: quantidade } }` → `400 Estoque insuficiente` se faltar saldo) e transição de status de pedido (`{ _id: id, status: 'pendente' }` → `'enviado'`).
- **Estrutura e Arquivos:**
  - `bloco2/`: `PATCH /produtos/:id` com `findByIdAndUpdate`, `$set`, `{ new: true, runValidators: true }` e `updateProdutoSchema` (`.partial().omit({ codigo: true })`).
  - `bloco3/`: Adição de `PATCH /produtos/:id/estoque` (`$inc` + `Logger.warn` para estoque crítico) e `PUT /produtos/:id` (`findOneAndReplace`) para comparação direta `PUT` x `PATCH`.
  - `bloco4/` *(Atividade "O Controle de Estoque" + Desafio Extra "Estoque Nunca Negativo e Pedidos")*: Projeto completo com `PATCH /produtos/:id`, `PATCH /produtos/:id/estoque`, `PATCH /produtos/:id/baixa` (`$gte` impedindo saldo negativo) e módulo `Pedidos` (`POST /pedidos`, `GET /pedidos`, `PATCH /pedidos/:id/enviar`).
- **Como rodar:**
  ```bash
  cd aula23/bloco4
  npm install
  # Copie .env.example para .env e preencha sua DATABASE_URL do Atlas (terminando em /loja), depois rode:
  npm run start:dev
  # Testes no Thunder Client (use um _id retornado por GET /produtos):
  # PATCH http://localhost:3000/produtos/<_id>          Body: {"preco": 49.9}        -> 200 OK (só o preço muda!)
  # PATCH http://localhost:3000/produtos/<_id>/estoque  Body: {"quantidade": -8}     -> 200 OK (+ WARN se estoque < 5)
  # PATCH http://localhost:3000/produtos/<_id>/baixa    Body: {"quantidade": 100}    -> 400 "Estoque insuficiente"
  # POST  http://localhost:3000/pedidos                 Body: {"cliente": "Ana", "valor": 120} -> 201 status "pendente"
  # PATCH http://localhost:3000/pedidos/<_id>/enviar                                 -> 200 "enviado" (2ª vez -> 400!)
  ```

---

### 🔹 [Aula 24 — CRUD: Exclusão (`Hard Delete`, `Soft Delete` e Registros Órfãos)](./aula24)
- **O que aprendemos:** Como implementar exclusão de documentos com responsabilidade no MongoDB + NestJS:
  - **Hard Delete** com **`findByIdAndDelete(id)`** e **`@HttpCode(204)`** (*No Content*, sem corpo), aplicando validações **antes** de apagar: `404 NotFoundException` (não existe), `403 ForbiddenException` (`protegido: true`) e `400 BadRequestException` (`estoque > 0`).
  - **Soft Delete (a lixeira):** arquivar marcando `{ $set: { ativo: false, excluidoEm: new Date() } }` (`PATCH /produtos/:id/arquivar`) e restaurar buscando pelo `_id` direto com `{ $set: { ativo: true }, $unset: { excluidoEm: 1 } }` (`PATCH /produtos/:id/restaurar`), mantendo a listagem principal filtrada por `{ ativo: true }`.
  - Critérios para escolher entre **Hard Delete** (rascunhos, exclusão exigida pela **LGPD**) e **Soft Delete** (produtos fora de linha presentes em histórico/relatórios, contas canceladas para auditoria).
  - Prevenção de **registros órfãos** checando referências em pedidos com **`pedidoModel.exists({ 'itens.produto': id })`** → **`409 ConflictException`**.
  - Lixeira completa com **`GET /produtos/lixeira`** (declarada antes de `:id`), esvaziamento por prazo com **`deleteMany({ ativo: false, excluidoEm: { $lt: limite } })`** (`DELETE /produtos/lixeira`) e soft delete no banco para **`Convidados`**.
- **Estrutura e Arquivos:**
  - `bloco2/`: Hard delete com `findByIdAndDelete`, `@HttpCode(204)`, campo `protegido` (`403`) e travas `404` e `400` (`estoque > 0`).
  - `bloco3/`: Adição de Soft Delete (`PATCH /produtos/:id/arquivar` e `/restaurar`) e módulo `Pedidos` demonstrando o bloqueio `409 Conflict` contra registros órfãos.
  - `bloco4/` *(Atividade "A Exclusão Segura" + Desafio Extra "A Lixeira de Verdade")*: Projeto completo com `DELETE /produtos/:id` (`204`/`400`/`403`/`404`/`409`), `PATCH /produtos/:id/arquivar` e `/restaurar`, `GET /produtos/lixeira`, `DELETE /produtos/lixeira` (`deleteMany` > 30 dias) e módulo `Convidados` com soft delete no MongoDB.
- **Como rodar:**
  ```bash
  cd aula24/bloco4
  npm install
  # Copie .env.example para .env e preencha sua DATABASE_URL do Atlas (terminando em /loja), depois rode:
  npm run start:dev
  # Testes no Thunder Client:
  # DELETE http://localhost:3000/produtos/<id_estoque_0>        -> 204 No Content (sem corpo)
  # DELETE http://localhost:3000/produtos/<id_estoque_12>       -> 400 "Ainda há itens em estoque"
  # DELETE http://localhost:3000/produtos/<id_protegido>        -> 403 "Item protegido"
  # PATCH  http://localhost:3000/produtos/<id>/arquivar         -> 200 { ativo: false, excluidoEm: ... }
  # GET    http://localhost:3000/produtos/lixeira               -> 200 [ itens arquivados ]
  # PATCH  http://localhost:3000/produtos/<id>/restaurar        -> 200 { ativo: true }
  # DELETE http://localhost:3000/produtos/lixeira               -> 200 { removidos: N, corteDias: 30 }
  # DELETE http://localhost:3000/convidados/<id>                -> 204 No Content (soft delete no banco)
  ```

---

### 🔹 [Aula 25 — Relacionamentos e Populate (`ObjectId`, `ref` e `populate()`)](./aula25)
- **O que aprendemos:** Como modelar relacionamentos entre coleções no MongoDB com Mongoose e trazer documentos conectados sob demanda:
  - Critério prático entre **documento embutido (*embedded*)** (pequeno e exclusivo daquele documento, como `garantia: { meses, tipo }`) e **referência** (compartilhado e mutável, guardando só o `ObjectId` + `ref: Fabricante.name`).
  - Criação do recurso **`Fabricantes`** (`FabricanteSchema`, `FabricantesModule`, `GET`/`POST /fabricantes`) e validação do ID de referência via Regex no Zod (`/^[a-f0-9]{24}$/i`) evitando `Cast to ObjectId failed`.
  - Uso de **`.populate('fabricante')`** (completo) e **população seletiva** **`.populate('fabricante', 'nome')`** (respostas leves e sem problema N+1), garantindo o registro dos Models com `forFeature` para evitar `MissingSchemaError`.
  - **Caminho de volta e integridade referencial:** listar produtos de uma fabricante (`GET /fabricantes/:id/produtos`), validar se o fabricante existe no `POST`/`PATCH` de produto (`404 Not Found`) e bloquear a exclusão de fabricante que ainda possui produtos (`DELETE /fabricantes/:id` → `409 Conflict`).
- **Estrutura e Arquivos:**
  - `bloco2/`: `FabricantesModule` + `ProdutoSchema` com `garantia` embutida e `fabricante` por referência (`ObjectId` + `ref: Fabricante.name`), listando sem `populate()` para contrastar.
  - `bloco3/`: Comparação prática de `GET /produtos` (população seletiva `'nome'`), `GET /produtos/completo` (`populate('fabricante')`) e `GET /produtos/sem-populate`.
  - `bloco4/` *(Atividade "Produtos e Fabricantes" + Desafio Extra "O Caminho de Volta")*: Projeto completo com `GET /produtos` paginado e populado seletivamente, `PATCH /produtos/:id` ligando produtos a fabricantes com checagem `404`, `GET /fabricantes/:id/produtos` e `DELETE /fabricantes/:id` com bloqueio `409`.
- **Como rodar:**
  ```bash
  cd aula25/bloco4
  npm install
  # Copie .env.example para .env e preencha sua DATABASE_URL do Atlas (terminando em /loja), depois rode:
  npm run start:dev
  # Testes no Thunder Client:
  # POST   http://localhost:3000/fabricantes              Body: {"nome":"Bosch","pais":"Alemanha"} -> 201 Created
  # POST   http://localhost:3000/produtos                 Body: {...,"fabricante":"<ID_BOSCH>"}    -> 201 Created
  # GET    http://localhost:3000/produtos                                                          -> 200 com fabricante { _id, nome }
  # GET    http://localhost:3000/fabricantes/<ID_BOSCH>/produtos                                   -> 200 lista produtos da Bosch
  # DELETE http://localhost:3000/fabricantes/<ID_BOSCH>                                            -> 409 "Fabricante tem produtos"
  ```

---

### 🔹 [Aula 26 — Middlewares do Mongoose (Hooks `pre`, `post` e `bcrypt`)](./aula26)
- **O que aprendemos:** Como automatizar regras de padronização, segurança de senhas e auditoria usando **Hooks (Middlewares)** do Mongoose:
  - Diferença entre **`pre('save')`** (executa antes de gravar no banco) e **`post('save')`** (executa depois de gravar, ideal para logs e notificações), e por que hooks devem ser escritos sempre com **`function`** (nunca *arrow function*, que deixa `this` como `undefined`).
  - Padronização automática no `ProdutoSchema` (`trim()`, `toUpperCase()` em `codigo` e geração automática de **`slug`** sem acentos, ex.: `"Óculos de proteção"` → `"oculos-de-protecao"`).
  - Segurança de senhas com **hash irreversível + Salt aleatório** usando **`bcryptjs`** (`bcrypt.genSalt(10)` + `bcrypt.hash()`), protegido por **`if (!this.isModified('senha')) return;`** para impedir "hash do hash" ao editar outros campos.
  - **Dupla proteção contra vazamento de senha:** `select: false` no `@Prop` (oculta `senha` de todos os `find()`) + remoção explícita do campo no retorno do `POST /usuarios` (nem o hash sai da API).
  - Verificação de credenciais em `POST /usuarios/conferir` usando **`.select('+senha')`** + **`bcrypt.compare()`** (`200 OK` ou `401 Unauthorized`) e edição de nome com `.save()` comprovando o funcionamento de `isModified('senha')`.
- **Estrutura e Arquivos:**
  - `bloco2/`: `ProdutoSchema` com hooks `pre('save')` (`trim`, `codigo` maiúsculo e `slug` automático) e `post('save')` (log no terminal).
  - `bloco3/`: `UsuariosModule` com `UsuarioSchema` (`select: false` na senha, `pre('save')` com `bcryptjs` + `isModified('senha')`, `post('save')` registrando novo acesso) e `POST`/`GET /usuarios` sem vazar senha nem hash.
  - `bloco4/` *(Atividade "O Guardião de Acessos" + Desafio Extra "Testar a Senha")*: Projeto completo integrando `ProdutosModule` (hook de `slug`) e `UsuariosModule` (`POST /usuarios`, `GET /usuarios`, `POST /usuarios/conferir` com `.select('+senha')` + `bcrypt.compare` e `PATCH /usuarios/:id` via `.save()`).
- **Como rodar:**
  ```bash
  cd aula26/bloco4
  npm install
  # Copie .env.example para .env e preencha sua DATABASE_URL do Atlas (terminando em /loja), depois rode:
  npm run start:dev
  # Testes no Thunder Client:
  # POST  http://localhost:3000/produtos          Body: {"nome":" Óculos de proteção ","preco":22.9,"categoria":"EPI","codigo":"epi-206"} -> 201 com slug "oculos-de-protecao"
  # POST  http://localhost:3000/usuarios          Body: {"nome":"Ana","email":"ana@senai.br","senha":"Senha123"}                           -> 201 SEM senha (confira o hash no Compass!)
  # GET   http://localhost:3000/usuarios                                                                                                   -> 200 SEM senha
  # POST  http://localhost:3000/usuarios/conferir Body: {"email":"ana@senai.br","senha":"Senha123"}                                        -> 200 { "mensagem": "Bem-vindo, Ana!" }
  # PATCH http://localhost:3000/usuarios/<ID>     Body: {"nome":"Ana Paula"}                                                               -> 200 (senha continua valendo no /conferir!)
  ```

---

## 🔄 Acompanhamento da Sprint

Este `README.md` é mantido sincronizado com o andamento da **Sprint 4** e atualizado a cada nova aula adicionada ao repositório (`aula27/`, `aula28/`, etc.).

