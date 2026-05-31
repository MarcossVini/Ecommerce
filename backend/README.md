# E-commerce Backend

API RESTful para plataforma de e-commerce desenvolvida com NestJS, TypeORM e PostgreSQL.

## 🚀 Início Rápido

### Instalação de Dependências

```bash
npm install
```

### Configuração do Banco de Dados

```bash
# Copiar variáveis de ambiente
cp .env.example .env

# Editar .env com suas credenciais PostgreSQL
nano .env

# Executar migrations
npm run migration:run
```

### Execução em Desenvolvimento

```bash
npm run dev
```

Servidor estará disponível em: `http://localhost:3001`

Documentação Swagger: `http://localhost:3001/api/docs`

## 📦 Scripts Disponíveis

```bash
npm run dev              # Iniciar em desenvolvimento com hot reload
npm run build            # Build para produção
npm start                # Iniciar build em produção
npm run lint             # Executar ESLint
npm run format           # Formatar código com Prettier
npm run type-check       # Verificar tipos TypeScript
npm run test             # Executar testes unitários
npm run test:watch       # Testes em watch mode
npm run test:cov         # Testes com cobertura
npm run test:e2e         # Testes E2E

# TypeORM & Migrations
npm run migration:run     # Aplicar migrations pendentes
npm run migration:revert  # Reverter última migration
npm run migration:show    # Mostrar status das migrations
```

## 🏗️ Arquitetura

### Estrutura de Pastas

```
src/
├── modules/              # Módulos de negócio
│   ├── products/         # Módulo de Produtos
│   │   ├── entities/     # Entidades TypeORM
│   │   ├── dto/          # Data Transfer Objects
│   │   ├── services/     # Lógica de negócio
│   │   ├── controllers/  # Rotas HTTP
│   │   └── products.module.ts
│   └── orders/           # Módulo de Pedidos
│       ├── entities/
│       ├── dto/
│       ├── services/
│       ├── controllers/
│       └── orders.module.ts
├── common/               # Código compartilhado
│   ├── filters/         # Exception filters
│   └── interceptors/    # HTTP interceptors
├── database/
│   ├── migrations/      # TypeORM migrations
│   └── data-source.ts   # Configuração TypeORM
├── app.module.ts        # Módulo raiz
└── main.ts              # Ponto de entrada
```

## 🔗 Endpoints da API

### Produtos

- `GET /products` - Listar todos os produtos
- `GET /products/:id` - Obter produto por ID
- `POST /products` - Criar novo produto
- `PATCH /products/:id` - Atualizar produto
- `DELETE /products/:id` - Deletar produto

### Pedidos

- `GET /orders` - Listar todos os pedidos
- `GET /orders?email=customer@example.com` - Filtrar pedidos por email
- `GET /orders/:id` - Obter pedido por ID
- `POST /orders` - Criar novo pedido
- `PATCH /orders/:id` - Atualizar status do pedido
- `DELETE /orders/:id` - Deletar pedido

## 📊 Entidades do Banco de Dados

### Product

```sql
CREATE TABLE products (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  stock INT NOT NULL,
  imageUrl VARCHAR,
  createdAt TIMESTAMP DEFAULT NOW(),
  updatedAt TIMESTAMP DEFAULT NOW()
);
```

### Order

```sql
CREATE TABLE orders (
  id UUID PRIMARY KEY,
  status ENUM ('pending', 'processing', 'shipped', 'delivered', 'cancelled'),
  totalAmount DECIMAL(12,2) NOT NULL,
  customerEmail VARCHAR(255) NOT NULL,
  createdAt TIMESTAMP DEFAULT NOW(),
  updatedAt TIMESTAMP DEFAULT NOW()
);
```

### OrderItem

```sql
CREATE TABLE order_items (
  id UUID PRIMARY KEY,
  orderId UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  productId UUID NOT NULL REFERENCES products(id),
  quantity INT NOT NULL,
  unitPrice DECIMAL(10,2) NOT NULL
);
```

## 🔐 Variáveis de Ambiente

Veja [.env.example](.env.example) para a lista completa.

```env
DATABASE_URL=postgresql://user:password@localhost:5432/ecommerce_db
JWT_SECRET=sua-chave-secreta-aqui
JWT_EXPIRATION=24h
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

## 🧪 Testes

```bash
# Testes unitários
npm run test

# Testes em watch mode
npm run test:watch

# Cobertura de testes
npm run test:cov

# Testes E2E
npm run test:e2e
```

## 🎯 Boas Práticas

- ✅ TypeScript com strict mode
- ✅ Validação com class-validator
- ✅ ORM com TypeORM
- ✅ Documentação Swagger/OpenAPI
- ✅ ESLint + Prettier
- ✅ Error handling global
- ✅ CORS configurado
- ✅ Migrations versionadas

## 📚 Recursos

- [NestJS Documentation](https://docs.nestjs.com/)
- [TypeORM Documentation](https://typeorm.io/)
- [Class Validator](https://github.com/typestack/class-validator)
- [Swagger/OpenAPI](https://swagger.io/)
- [PostgreSQL](https://www.postgresql.org/)
- [Docker](https://www.docker.com/)
- [Jest](https://jestjs.io/)
