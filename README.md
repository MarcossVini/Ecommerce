# E-commerce Monorepo

Aplicação full stack de e-commerce desenvolvida com NestJS e Next.js, seguindo as melhores práticas de desenvolvimento.

## 📋 Estrutura do Projeto

```
desafio-tecnico/
├── backend/                        # API NestJS
│   ├── src/
│   │   ├── modules/
│   │   │   ├── products/           # Listagem de produtos
│   │   │   └── orders/             # Pedidos, checkout e e-mail
│   │   ├── common/                 # Filters, interceptors compartilhados
│   │   ├── database/
│   │   │   ├── data-source.ts      # Configuração TypeORM CLI
│   │   │   ├── migrations/         # Migrations do banco
│   │   │   └── seeds/
│   │   │       ├── products.data.ts  # Dados de seed (8 produtos)
│   │   │       └── run-seed.ts       # Runner do seed
│   │   └── main.ts
│   ├── test/
│   │   ├── unit/                   # Testes unitários (Jest)
│   │   └── e2e/                    # Testes end-to-end (Supertest + banco real)
│   │       ├── helpers/
│   │       │   └── setup.ts        # Setup do app de teste e helpers de banco
│   │       └── checkout.e2e-spec.ts
│   ├── jest.config.js              # Config Jest (unit + e2e como projects)
│   └── package.json
├── frontend/                       # Aplicação Next.js
│   ├── app/                        # App Router
│   ├── components/                 # Componentes React
│   └── package.json
├── package.json                    # Root workspace (npm workspaces)
└── README.md
```

## 🚀 Instalação e Execução

### Pré-requisitos

- Node.js 20+
- npm 10+
- PostgreSQL 13+ **ou** Docker
- Git

### 1. Clonar o Repositório

```bash
git clone <repository-url>
cd desafio-tecnico
```

### 2. Instalar Dependências

```bash
npm install
```

### 3. Configurar Variáveis de Ambiente

```bash
cp backend/.env.example backend/.env
```

Edite `backend/.env` com suas configurações:

```dotenv
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/ecommerce
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=ecommerce

JWT_SECRET=sua-chave-secreta-aqui

FRONTEND_URL=http://localhost:3000
BACKEND_URL=http://localhost:3001
NEXT_PUBLIC_API_URL=http://localhost:3001

NODE_ENV=development
```

### 4. Subir o Banco de Dados

**Com Docker (recomendado):**

```bash
docker run --name postgres-ecommerce \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=ecommerce \
  -p 5432:5432 \
  -d postgres:16
```

**Ou use o docker-compose do projeto:**

```bash
npm run docker:postgres
```

### 5. Rodar as Migrations

```bash
cd backend
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/ecommerce \
  npx typeorm-ts-node-commonjs migration:run -d src/database/data-source.ts
```

> **Windows (PowerShell):**
>
> ```powershell
> $env:DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ecommerce"
> npx typeorm-ts-node-commonjs migration:run -d src/database/data-source.ts
> ```

### 6. Popular o Banco (Seed)

```bash
# Inserir os 8 produtos iniciais
npm run seed

# Ou limpar e reinserir do zero
npm run seed:reset
```

> **Importante:** o seed lê o `DATABASE_URL` do `.env`. Se a variável não estiver carregada, passe explicitamente:
>
> ```powershell
> $env:DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ecommerce"; npm run seed:reset
> ```

### 7. Iniciar em Desenvolvimento

```bash
# Na raiz — inicia backend e frontend em paralelo
npm run dev
```

- **Backend:** http://localhost:3001
- **Frontend:** http://localhost:3000
- **Swagger:** http://localhost:3001/api/docs

---

## 📦 Scripts Disponíveis

### Raiz (Monorepo)

| Script                    | Descrição                             |
| ------------------------- | ------------------------------------- |
| `npm run dev`             | Inicia backend e frontend em paralelo |
| `npm run build`           | Build de todos os projetos            |
| `npm run lint`            | ESLint em todos os projetos           |
| `npm run format`          | Prettier em todos os projetos         |
| `npm run type-check`      | TypeScript type checking              |
| `npm run seed`            | Popula o banco com produtos iniciais  |
| `npm run docker:postgres` | Sobe o PostgreSQL via Docker          |

### Backend (`cd backend`)

| Script               | Descrição                                |
| -------------------- | ---------------------------------------- |
| `npm run dev`        | Dev com hot reload (porta 3001)          |
| `npm run build`      | Build para produção                      |
| `npm run test`       | Testes unitários                         |
| `npm run test:e2e`   | Testes end-to-end (requer banco rodando) |
| `npm run test:cov`   | Cobertura de testes                      |
| `npm run seed`       | Seed de produtos                         |
| `npm run seed:reset` | Limpa e re-insere todos os dados         |
| `npm run lint`       | ESLint                                   |
| `npm run format`     | Prettier                                 |

### Frontend (`cd frontend`)

| Script          | Descrição                       |
| --------------- | ------------------------------- |
| `npm run dev`   | Dev com hot reload (porta 3000) |
| `npm run build` | Build para produção             |
| `npm run start` | Inicia build de produção        |
| `npm run lint`  | ESLint                          |

---

## 🧪 Testes

### Testes Unitários

Cobrem controllers e services de forma isolada com mocks.

```bash
cd backend
npm run test
```

**Suites existentes:**

- `products.controller.spec.ts`
- `products.service.spec.ts`
- `orders.controller.spec.ts`
- `orders.service.spec.ts`
- `checkout.controller.spec.ts`

### Testes E2E

Testam o fluxo completo contra o banco de dados real usando Supertest. O banco é limpo e repopulado com os dados do seed antes de cada execução.

```bash
cd backend
# Requer banco rodando e DATABASE_URL definida
$env:DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ecommerce"; npm run test:e2e
```

**Cenários cobertos (`checkout.e2e-spec.ts`):**

- ✅ Pedido bem-sucedido retorna 201 com itens
- ✅ Estoque é decrementado após pedido
- ✅ Pedido é persistido no banco
- ✅ Retorna 400 quando estoque insuficiente
- ✅ Não decrementa estoque em caso de erro
- ✅ Retorna 404 para produto inexistente
- ✅ Retorna 400 para e-mail inválido
- ✅ Retorna 400 para `orderItems` vazio
- ✅ Retorna 400 para body ausente

---

## 🏗️ Arquitetura do Backend

### Módulos

- **ProductsModule** — listagem paginada de produtos
- **OrdersModule** — criação de pedidos, validação de estoque e envio de e-mail de confirmação

### Camadas

```
Controller → Service → Repository (TypeORM) → PostgreSQL
```

- **Controllers** — recebem requisições HTTP, delegam ao service
- **Services** — lógica de negócio (validação de estoque, cálculo de total, disparo de e-mail)
- **DTOs** — validação de entrada com `class-validator` e `class-transformer`
- **Entities** — mapeamento TypeORM para o banco

### Segurança

- `ValidationPipe` global com `whitelist: true` e `forbidNonWhitelisted: true`
- Helmet para headers de segurança
- CORS restrito à origem do frontend (`FRONTEND_URL`)
- Rate limiting via `@nestjs/throttler`

---

## 📊 Banco de Dados

### Entidades

#### Product

| Campo       | Tipo          | Descrição              |
| ----------- | ------------- | ---------------------- |
| id          | uuid (PK)     | Gerado automaticamente |
| name        | varchar(255)  | Nome do produto        |
| description | text          | Descrição              |
| price       | decimal(10,2) | Preço                  |
| stock       | int           | Estoque disponível     |
| imageUrl    | varchar       | URL da imagem          |
| createdAt   | timestamp     | Criação automática     |
| updatedAt   | timestamp     | Atualização automática |

#### Order

| Campo         | Tipo      | Descrição                                       |
| ------------- | --------- | ----------------------------------------------- |
| id            | uuid (PK) | Gerado automaticamente                          |
| status        | enum      | `pending`, `processing`, `shipped`, `delivered` |
| totalAmount   | decimal   | Total calculado no backend                      |
| customerEmail | varchar   | E-mail do cliente                               |
| createdAt     | timestamp | Criação automática                              |

#### OrderItem

| Campo     | Tipo      | Descrição                           |
| --------- | --------- | ----------------------------------- |
| id        | uuid (PK) | Gerado automaticamente              |
| orderId   | uuid (FK) | Referência ao pedido                |
| productId | uuid (FK) | Referência ao produto               |
| quantity  | int       | Quantidade                          |
| unitPrice | decimal   | Preço unitário no momento da compra |

### Seed

O seed insere 8 produtos de exemplo (periféricos e eletrônicos) e 1 pedido de exemplo. Execute com:

```bash
npm run seed:reset
```

---

## 📚 Documentação da API

Com o backend rodando, acesse:

```
http://localhost:3001/api/docs
```

### Endpoints principais

| Método | Rota        | Descrição                          |
| ------ | ----------- | ---------------------------------- |
| GET    | `/produtos` | Lista produtos (paginado)          |
| POST   | `/carrinho` | Adiciona item ao carrinho          |
| PUT    | `/carrinho` | Atualiza quantidade ou remove item |
| GET    | `/carrinho` | Retorna itens do carrinho atual    |
| POST   | `/checkout` | Finaliza a compra e envia e-mail   |

---

## 🔒 Qualidade de Código

- **TypeScript** — tipagem estrita em todo o projeto, sem `any`
- **ESLint** — regras TypeScript com `--max-warnings 0`
- **Prettier** — formatação automática
- **Husky + lint-staged** — validação automática em commits
- **class-validator** — validação de DTOs com mensagens descritivas

---

## 🔧 Variáveis de Ambiente

Consulte `backend/.env.example` para a lista completa. As principais:

| Variável       | Descrição                    | Exemplo                                    |
| -------------- | ---------------------------- | ------------------------------------------ |
| `DATABASE_URL` | Connection string PostgreSQL | `postgresql://user:pass@localhost:5432/db` |
| `JWT_SECRET`   | Chave para tokens JWT        | string aleatória longa                     |
| `FRONTEND_URL` | Origem permitida no CORS     | `http://localhost:3000`                    |
| `NODE_ENV`     | Ambiente de execução         | `development`                              |

---

## 📝 Decisões Técnicas

- **Monorepo com npm workspaces** — facilita gerenciamento de dependências e scripts unificados
- **TypeORM com migrations** — controle de versão do schema do banco, sem `synchronize: true` em produção
- **Seed separado do código de produção** — dados iniciais em `src/database/seeds/`, não acoplados ao módulo
- **E-mail não bloqueia o pedido** — falha no envio de e-mail é logada mas não reverte a compra
- **Carrinho em memória** — simplifica a implementação para o escopo do desafio; pode ser migrado para Redis
- **Testes e2e com banco real** — mais confiáveis que mocks para validar fluxo completo de checkout
