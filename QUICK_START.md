# ⚡ Início Rápido

Guia rápido para começar a usar a plataforma em 5 minutos.

## 🚀 Instalação Rápida

```bash
# 1. Clone o repositório
git clone https://github.com/junior19908/fundos.git
cd fundos

# 2. Instale as dependências
npm run install:all

# 3. Configure o banco (SQLite para desenvolvimento rápido)
cd backend
# Edite prisma/schema.prisma para usar SQLite se preferir
npx prisma migrate dev
npx prisma generate

# 4. Configure variáveis de ambiente
cp .env.example .env
# Edite .env com suas configurações básicas

# 5. Inicie o backend
npm run dev

# 6. Em outro terminal, inicie o frontend
cd ../frontend
cp .env.example .env
npm run dev
```

## ✅ Pronto!

Acesse: `http://localhost:5173`

## 🎯 Primeiros Passos

1. **Criar uma conta**: `/register`
2. **Fazer login**: `/login`
3. **Criar uma campanha**: `/create-campaign`
4. **Fazer uma doação**: Acesse uma campanha e clique em "Fazer Doação"

## 📝 Configuração Mínima

### Backend (.env)
```env
DATABASE_URL="file:./dev.db"  # SQLite para desenvolvimento
JWT_SECRET="qualquer-string-secreta"
FRONTEND_URL="http://localhost:5173"
```

### Frontend (.env)
```env
VITE_API_URL="http://localhost:3001/api"
```

## 🆘 Problemas?

Consulte [SETUP.md](./SETUP.md) para guia completo.

