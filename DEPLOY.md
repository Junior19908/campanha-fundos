# 🚀 Guia de Deploy

Este documento contém instruções detalhadas para fazer o deploy da plataforma de angariação de fundos.

## 📋 Pré-requisitos

- Conta no GitHub
- Conta na Vercel (frontend)
- Conta na Railway ou Render (backend)
- Banco de dados PostgreSQL (Railway, Supabase, ou Neon)
- Conta no Stripe (pagamentos)
- Conta em serviço de email (SendGrid, Resend, etc.)

## 🗄️ Banco de Dados

### Opção 1: Railway PostgreSQL

1. Acesse [Railway](https://railway.app)
2. Crie um novo projeto
3. Adicione um serviço PostgreSQL
4. Copie a connection string

### Opção 2: Supabase

1. Acesse [Supabase](https://supabase.com)
2. Crie um novo projeto
3. Vá em Settings > Database
4. Copie a connection string

### Opção 3: Neon

1. Acesse [Neon](https://neon.tech)
2. Crie um novo projeto
3. Copie a connection string

### Configurar Schema

```bash
cd backend
npm install
npx prisma migrate deploy
npx prisma generate
```

## 🔧 Backend (Railway/Render)

### Railway

1. Conecte seu repositório GitHub
2. Selecione o diretório `backend`
3. Configure as variáveis de ambiente:
   ```
   DATABASE_URL=postgresql://...
   JWT_SECRET=seu_jwt_secret_super_seguro
   JWT_EXPIRES_IN=7d
   PORT=3001
   NODE_ENV=production
   FRONTEND_URL=https://seu-frontend.vercel.app
   STRIPE_SECRET_KEY=sk_live_...
   STRIPE_WEBHOOK_SECRET=whsec_...
   PIX_API_KEY=sua_chave_pix
   PIX_API_URL=https://api.pix.com
   EMAIL_FROM=noreply@fundos.com
   SMTP_HOST=smtp.sendgrid.net
   SMTP_PORT=587
   SMTP_USER=apikey
   SMTP_PASS=sua_api_key
   ```
4. Configure o build command: `npm install && npm run build`
5. Configure o start command: `npm start`
6. Adicione o comando de migração no build: `npm run db:migrate`

### Render

1. Crie um novo Web Service
2. Conecte seu repositório GitHub
3. Configure:
   - Build Command: `cd backend && npm install && npm run build`
   - Start Command: `cd backend && npm start`
4. Configure as mesmas variáveis de ambiente acima

## 🎨 Frontend (Vercel)

1. Acesse [Vercel](https://vercel.com)
2. Importe seu repositório GitHub
3. Configure:
   - Framework Preset: Vite
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Configure as variáveis de ambiente:
   ```
   VITE_API_URL=https://seu-backend.railway.app/api
   VITE_STRIPE_PUBLIC_KEY=pk_live_...
   ```
5. Deploy!

## 🔐 Configuração do Stripe

1. Acesse [Stripe Dashboard](https://dashboard.stripe.com)
2. Obtenha suas chaves de API (modo produção)
3. Configure webhook:
   - URL: `https://seu-backend.railway.app/api/donations/webhook/stripe`
   - Eventos: `payment_intent.succeeded`
4. Copie o webhook secret

## 📧 Configuração de Email

### SendGrid

1. Crie uma conta no [SendGrid](https://sendgrid.com)
2. Gere uma API Key
3. Configure as variáveis SMTP no backend

### Resend

1. Crie uma conta no [Resend](https://resend.com)
2. Gere uma API Key
3. Use como SMTP ou integração direta

## ✅ Verificação Pós-Deploy

- [ ] Frontend acessível
- [ ] Backend respondendo em `/health`
- [ ] Banco de dados conectado
- [ ] Autenticação funcionando
- [ ] Criação de campanha funcionando
- [ ] Pagamentos testados (modo teste)
- [ ] Webhooks configurados
- [ ] Emails sendo enviados

## 🔄 Atualizações

Para atualizar a aplicação:

1. Faça push para o repositório
2. O deploy será automático (Vercel e Railway)
3. Se necessário, rode migrações: `npx prisma migrate deploy`

## 🐛 Troubleshooting

### Backend não inicia
- Verifique as variáveis de ambiente
- Verifique os logs no Railway/Render
- Confirme que o banco está acessível

### Frontend não conecta ao backend
- Verifique `VITE_API_URL`
- Verifique CORS no backend
- Verifique se o backend está rodando

### Migrações falhando
- Verifique `DATABASE_URL`
- Execute manualmente: `npx prisma migrate deploy`
- Verifique permissões do banco

