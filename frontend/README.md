# E-commerce Frontend

Interface moderna do e-commerce desenvolvida com Next.js 14, TypeScript e Tailwind CSS.

## 🚀 Início Rápido

### Instalação de Dependências

```bash
npm install
```

### Configuração

```bash
# Copiar variáveis de ambiente
cp .env.example .env.local

# Editar .env.local com suas configurações
nano .env.local
```

### Execução em Desenvolvimento

```bash
npm run dev
```

Acesse: `http://localhost:3000`

## 📦 Scripts Disponíveis

```bash
npm run dev              # Iniciar desenvolvimento com hot reload
npm run build            # Build para produção
npm start                # Iniciar servidor de produção
npm run lint             # Executar ESLint
npm run format           # Formatar código com Prettier
npm run type-check       # Verificar tipos TypeScript
```

## 🏗️ Arquitetura

### Estrutura de Pastas

```
app/                     # App Router do Next.js 14
├── layout.tsx           # Layout raiz
├── page.tsx             # Home page
├── globals.css          # Estilos globais
├── products/            # Rota /products
│   └── page.tsx
└── cart/                # Rota /cart
    └── page.tsx

components/              # Componentes reutilizáveis
├── Header.tsx
├── ProductCard.tsx
└── Cart.tsx

lib/                     # Utilitários
├── api.ts              # Cliente HTTP com axios
└── types.ts            # Type definitions

public/                 # Arquivos estáticos
```

## 🎨 Design & Styling

- **Framework**: Tailwind CSS
- **Componentes customizados**: Definidos em `globals.css`
- **Responsivo**: Mobile-first approach
- **Cores**:
  - Primary: #1f2937 (Cinza escuro)
  - Secondary: #0ea5e9 (Azul claro)

### Classes Disponíveis

```html
<!-- Botões -->
<button class="btn btn-primary">Primário</button>
<button class="btn btn-secondary">Secundário</button>
<button class="btn btn-danger">Perigo</button>

<!-- Cards -->
<div class="card">Conteúdo</div>

<!-- Inputs -->
<input type="text" class="input" placeholder="Digite..." />
```

## 🔗 API Integration

Cliente HTTP pré-configurado em `lib/api.ts`:

```typescript
import api from '@/lib/api';

// GET
const products = await api.get('/products');

// POST
const newOrder = await api.post('/orders', data);

// PATCH
const updated = await api.patch(`/products/${id}`, data);

// DELETE
await api.delete(`/products/${id}`);
```

Base URL: `http://localhost:3001` (configurável via `NEXT_PUBLIC_API_URL`)

## 🔐 Variáveis de Ambiente

Veja [.env.example](.env.example) para detalhes.

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

## 🧪 Testes

```bash
npm run test          # Executar testes
npm run test:watch    # Watch mode
```

## 📱 Páginas

### Home (`/`)

- Banner de boas-vindas
- Destaque de recursos (Fast Shipping, Secure Payment, Easy Returns)
- CTA para começar a comprar

### Produtos (`/products`)

- Listagem de todos os produtos
- Grid responsivo (3 colunas)
- Informações de preço, estoque e imagem
- Botão "Add to Cart"

### Carrinho (`/cart`)

- Página inicial de carrinho vazio
- Link para continuar comprando

## 🎯 Boas Práticas

- ✅ TypeScript strict mode
- ✅ Next.js 14 App Router
- ✅ Server Components onde possível
- ✅ Tailwind CSS para styling
- ✅ ESLint + Prettier
- ✅ Image optimization
- ✅ Responsive design
- ✅ Error handling

## 📚 Recursos

- [Next.js 14 Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [React](https://react.dev/)
