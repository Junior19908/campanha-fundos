# 🎯 Plataforma de Angariação de Fundos

Plataforma moderna, segura e confiável para apresentação de causas/projetos e recebimento de doações online.

## 📋 Índice

- [Arquitetura](#arquitetura)
- [Stack Tecnológica](#stack-técnica)
- [Funcionalidades](#funcionalidades)
- [Instalação](#instalação)
- [Configuração](#configuração)
- [Deploy](#deploy)
- [Segurança e LGPD](#segurança-e-lgpd)

## 🏗️ Arquitetura

### Visão Geral

```
┌─────────────────┐
│   Frontend      │  React + TypeScript + Tailwind CSS
│   (Vercel)      │
└────────┬────────┘
         │ HTTPS/REST API
┌────────▼────────┐
│   Backend       │  Node.js + Express + TypeScript
│   (Railway)     │
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
┌───▼───┐ ┌──▼────┐
│  DB   │ │ Stripe│
│Postgres│ │  PIX │
└───────┘ └──────┘
```

### Estrutura do Projeto

```
fundos/
├── frontend/          # Aplicação React
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── utils/
│   └── package.json
├── backend/           # API Node.js
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── middleware/
│   │   └── services/
│   └── package.json
└── README.md
```

## 🛠️ Stack Técnica

### Frontend
- **React 18** - Biblioteca UI moderna
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização utilitária
- **Vite** - Build tool rápida
- **React Router** - Roteamento
- **Axios** - Cliente HTTP
- **React Query** - Gerenciamento de estado servidor

### Backend
- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **TypeScript** - Tipagem estática
- **Prisma** - ORM para banco de dados
- **PostgreSQL** - Banco de dados relacional
- **JWT** - Autenticação
- **Bcrypt** - Hash de senhas
- **Zod** - Validação de schemas

### Integrações
- **Stripe** - Pagamentos com cartão
- **API PIX** - Pagamentos instantâneos
- **SendGrid/Resend** - Emails transacionais

### Infraestrutura
- **Vercel** - Deploy frontend
- **Railway/Render** - Deploy backend
- **PostgreSQL** - Banco de dados gerenciado

## ✨ Funcionalidades

### Públicas
- ✅ Visualização de campanhas
- ✅ Doação via PIX
- ✅ Doação via cartão de crédito/débito
- ✅ Histórico de doações (opcional)
- ✅ Compartilhamento social

### Autenticadas
- ✅ Criar campanha
- ✅ Gerenciar campanha própria
- ✅ Ver doações recebidas
- ✅ Atualizar progresso da campanha

### Administrativas
- ✅ Dashboard de campanhas
- ✅ Relatórios de doações
- ✅ Moderação de campanhas

## 🚀 Instalação

### Pré-requisitos
- Node.js 18+
- PostgreSQL 14+ (ou SQLite para desenvolvimento)
- npm ou yarn

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
npm install
npm run dev
```

## ⚙️ Configuração

### Variáveis de Ambiente

#### Frontend (.env)
```env
VITE_API_URL=http://localhost:3001
VITE_STRIPE_PUBLIC_KEY=pk_test_...
```

#### Backend (.env)
```env
DATABASE_URL=postgresql://user:password@localhost:5432/fundos
JWT_SECRET=seu_jwt_secret_super_seguro
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
PIX_API_KEY=sua_chave_pix
PIX_API_URL=https://api.pix.com
EMAIL_FROM=noreply@fundos.com
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=sua_api_key
```

## 🔒 Segurança e LGPD

### Implementado
- ✅ HTTPS obrigatório em produção
- ✅ Validação de dados (Zod)
- ✅ Sanitização de inputs
- ✅ Rate limiting
- ✅ CORS configurado
- ✅ JWT com expiração
- ✅ Hash de senhas (bcrypt)
- ✅ Proteção contra SQL injection (Prisma)
- ✅ Proteção contra XSS
- ✅ Política de privacidade
- ✅ Termos de uso
- ✅ Consentimento LGPD
- ✅ Exclusão de dados (direito ao esquecimento)

## 📦 Deploy

### Frontend (Vercel)
```bash
cd frontend
vercel deploy
```

### Backend (Railway)
1. Conecte repositório GitHub
2. Configure variáveis de ambiente
3. Deploy automático

## 📊 Estimativa de Desenvolvimento

- **Fase 1** (Setup e estrutura): 2-3 dias
- **Fase 2** (Autenticação e campanhas): 3-4 dias
- **Fase 3** (Pagamentos): 4-5 dias
- **Fase 4** (UI/UX e responsividade): 3-4 dias
- **Fase 5** (Segurança e testes): 2-3 dias
- **Fase 6** (Deploy e documentação): 1-2 dias

**Total: 15-21 dias úteis**

## 🔮 Melhorias Futuras

- [ ] App mobile (React Native)
- [ ] Notificações push
- [ ] Sistema de metas e recompensas
- [ ] Integração com redes sociais
- [ ] Analytics avançado
- [ ] Multi-idioma
- [ ] Sistema de comentários
- [ ] Verificação de identidade (KYC)
- [ ] Integração com mais gateways
- [ ] Dashboard de analytics em tempo real

## 📄 Licença

MIT

## 👥 Contribuição

Contribuições são bem-vindas! Por favor, abra uma issue ou pull request.

