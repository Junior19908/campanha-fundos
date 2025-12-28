# 🏗️ Arquitetura do Sistema

## Visão Geral

A plataforma de angariação de fundos é uma aplicação full-stack moderna, construída com arquitetura de microserviços simplificada, separando frontend e backend.

## Diagrama de Arquitetura

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENTE (Browser)                    │
└────────────────────┬────────────────────────────────────┘
                     │ HTTPS
┌────────────────────▼────────────────────────────────────┐
│              FRONTEND (React + Vite)                    │
│  - Páginas públicas (Home, Campanha, Doação)            │
│  - Páginas autenticadas (Dashboard, Criar Campanha)     │
│  - Integração Stripe (client-side)                      │
│  - React Query (cache e estado servidor)                │
└────────────────────┬────────────────────────────────────┘
                     │ REST API
┌────────────────────▼────────────────────────────────────┐
│              BACKEND (Node.js + Express)                │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Middleware                                      │  │
│  │  - Autenticação JWT                              │  │
│  │  - Rate Limiting                                 │  │
│  │  - CORS                                           │  │
│  │  - Helmet (segurança)                            │  │
│  └──────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Rotas                                            │  │
│  │  - /api/auth (login, register)                    │  │
│  │  - /api/campaigns (CRUD campanhas)               │  │
│  │  - /api/donations (criar, listar)                │  │
│  │  - /api/users (perfil)                           │  │
│  └──────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────┐  │
│  │  Serviços                                         │  │
│  │  - Stripe (pagamentos cartão)                    │  │
│  │  - PIX (integração futura)                       │  │
│  │  - Email (notificações)                           │  │
│  └──────────────────────────────────────────────────┘  │
└────────────────────┬────────────────────────────────────┘
                     │
        ┌────────────┼────────────┐
        │            │            │
┌───────▼───┐ ┌──────▼──────┐ ┌──▼──────────┐
│ PostgreSQL │ │   Stripe    │ │  SendGrid   │
│  Database  │ │   Gateway   │ │    Email    │
└────────────┘ └─────────────┘ └─────────────┘
```

## Fluxo de Dados

### 1. Autenticação

```
Cliente → POST /api/auth/login
         ↓
Backend valida credenciais
         ↓
Gera JWT token
         ↓
Retorna token + dados do usuário
         ↓
Cliente armazena token (localStorage)
```

### 2. Criação de Campanha

```
Cliente autenticado → POST /api/campaigns
                     ↓
Backend valida dados (Zod)
                     ↓
Cria registro no banco (Prisma)
                     ↓
Retorna campanha criada
```

### 3. Processamento de Doação

#### Cartão de Crédito

```
Cliente → POST /api/donations (paymentMethod: CREDIT_CARD)
         ↓
Backend cria Donation (status: PENDING)
         ↓
Cria PaymentIntent no Stripe
         ↓
Retorna clientSecret
         ↓
Cliente confirma pagamento (Stripe.js)
         ↓
Stripe webhook → POST /api/donations/webhook/stripe
                ↓
Backend atualiza Donation (status: COMPLETED)
                ↓
Atualiza Campaign.current (incrementa)
```

#### PIX

```
Cliente → POST /api/donations (paymentMethod: PIX)
         ↓
Backend cria Donation (status: PENDING)
         ↓
Gera código PIX
         ↓
Retorna pixCode + QR Code
         ↓
Cliente paga via PIX
         ↓
(Webhook ou polling) → Confirma pagamento
                       ↓
Backend atualiza Donation (status: COMPLETED)
                       ↓
Atualiza Campaign.current (incrementa)
```

## Modelo de Dados

### Entidades Principais

1. **User**
   - id, email, name, password (hashed), role
   - Relacionamentos: campaigns, donations

2. **Campaign**
   - id, title, description, goal, current, imageUrl, status
   - Relacionamentos: user, donations, updates

3. **Donation**
   - id, amount, paymentMethod, status, campaignId, userId
   - Relacionamentos: campaign, user

4. **CampaignUpdate**
   - id, title, content, campaignId
   - Relacionamentos: campaign

## Segurança

### Camadas de Segurança

1. **Frontend**
   - Validação de formulários
   - Sanitização de inputs
   - HTTPS obrigatório

2. **Backend**
   - Helmet (headers de segurança)
   - CORS configurado
   - Rate limiting
   - Validação com Zod
   - Autenticação JWT
   - Hash de senhas (bcrypt)
   - Proteção SQL injection (Prisma)

3. **Banco de Dados**
   - Connection pooling
   - Índices otimizados
   - Constraints de integridade

## Performance

### Otimizações Implementadas

1. **Frontend**
   - Code splitting (Vite)
   - Lazy loading de rotas
   - React Query (cache)
   - Imagens otimizadas

2. **Backend**
   - Connection pooling (Prisma)
   - Índices no banco
   - Paginação de listagens
   - Queries otimizadas

## Escalabilidade

### Pontos de Escala

1. **Horizontal Scaling**
   - Backend: múltiplas instâncias (load balancer)
   - Banco: read replicas

2. **Vertical Scaling**
   - Aumentar recursos do servidor
   - Otimizar queries

3. **Cache**
   - Redis para sessões
   - CDN para assets estáticos

## Monitoramento

### Métricas Importantes

- Taxa de erro de requisições
- Tempo de resposta (p50, p95, p99)
- Taxa de conversão de doações
- Uptime do serviço

### Logs

- Erros e exceções
- Requisições importantes
- Transações financeiras

## Conformidade LGPD

### Implementado

- Consentimento explícito
- Política de privacidade
- Direito ao esquecimento (exclusão de dados)
- Criptografia de dados sensíveis
- Acesso restrito a dados pessoais

