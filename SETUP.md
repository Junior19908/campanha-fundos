# 🚀 Guia de Configuração Inicial

Este guia te ajudará a configurar o projeto localmente para desenvolvimento.

## 📋 Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn
- PostgreSQL 14+ (ou use SQLite para desenvolvimento)
- Git

## 🔧 Instalação

### 1. Clone o Repositório

```bash
git clone https://github.com/seu-usuario/fundos.git
cd fundos
```

### 2. Instale as Dependências

```bash
# Instalar todas as dependências
npm run install:all

# Ou individualmente:
cd frontend && npm install
cd ../backend && npm install
```

### 3. Configure o Banco de Dados

#### Opção A: PostgreSQL (Recomendado)

1. Crie um banco de dados PostgreSQL:
```bash
createdb fundos
```

2. Configure a connection string no `.env` do backend:
```env
DATABASE_URL="postgresql://usuario:senha@localhost:5432/fundos?schema=public"
```

#### Opção B: SQLite (Desenvolvimento)

1. Altere o `schema.prisma`:
```prisma
datasource db {
  provider = "sqlite"
  url      = "file:./dev.db"
}
```

2. Configure no `.env`:
```env
DATABASE_URL="file:./dev.db"
```

### 4. Configure Variáveis de Ambiente

#### Backend

Copie o arquivo de exemplo:
```bash
cp backend/.env.example backend/.env
```

Edite `backend/.env` e configure:
- `DATABASE_URL`: Connection string do banco
- `JWT_SECRET`: Uma string aleatória segura
- `FRONTEND_URL`: URL do frontend (http://localhost:5173)
- `STRIPE_SECRET_KEY`: Chave do Stripe (modo teste)
- `STRIPE_WEBHOOK_SECRET`: Secret do webhook (opcional para dev)

#### Frontend

Copie o arquivo de exemplo:
```bash
cp frontend/.env.example frontend/.env
```

Edite `frontend/.env` e configure:
- `VITE_API_URL`: URL do backend (http://localhost:3001/api)
- `VITE_STRIPE_PUBLIC_KEY`: Chave pública do Stripe (modo teste)

### 5. Execute as Migrações

```bash
cd backend
npx prisma migrate dev
npx prisma generate
```

### 6. Inicie os Servidores

#### Terminal 1 - Backend

```bash
cd backend
npm run dev
```

O backend estará rodando em `http://localhost:3001`

#### Terminal 2 - Frontend

```bash
cd frontend
npm run dev
```

O frontend estará rodando em `http://localhost:5173`

### 7. Acesse a Aplicação

Abra seu navegador em: `http://localhost:5173`

## 🧪 Testar a Aplicação

### 1. Criar uma Conta

1. Acesse `http://localhost:5173/register`
2. Preencha os dados
3. Faça login

### 2. Criar uma Campanha

1. Após login, vá em "Criar Campanha"
2. Preencha os dados
3. Salve

### 3. Fazer uma Doação

1. Acesse uma campanha
2. Clique em "Fazer Doação"
3. Escolha o valor e método de pagamento
4. Complete o processo

## 🛠️ Comandos Úteis

### Backend

```bash
# Desenvolvimento
npm run dev

# Build
npm run build

# Produção
npm start

# Migrações
npm run db:migrate

# Prisma Studio (interface visual do banco)
npm run db:studio
```

### Frontend

```bash
# Desenvolvimento
npm run dev

# Build
npm run build

# Preview do build
npm run preview
```

## 🐛 Troubleshooting

### Erro de Conexão com Banco

- Verifique se o PostgreSQL está rodando
- Confirme a connection string no `.env`
- Teste a conexão: `psql -d fundos`

### Erro de CORS

- Verifique `FRONTEND_URL` no backend
- Confirme que o frontend está na porta 5173

### Erro de Migração

- Delete o banco e recrie
- Execute: `npx prisma migrate reset`

### Porta já em uso

- Altere a porta no `vite.config.ts` (frontend)
- Altere a porta no `.env` (backend)

## 📚 Próximos Passos

- Leia [ARCHITECTURE.md](./ARCHITECTURE.md) para entender a arquitetura
- Leia [SECURITY.md](./SECURITY.md) para entender as medidas de segurança
- Leia [DEPLOY.md](./DEPLOY.md) para fazer deploy em produção

## 💡 Dicas

- Use Prisma Studio para visualizar dados: `npm run db:studio`
- Configure hot reload para desenvolvimento mais rápido
- Use o modo de desenvolvimento do Stripe para testar pagamentos
- Mantenha as dependências atualizadas: `npm outdated`

