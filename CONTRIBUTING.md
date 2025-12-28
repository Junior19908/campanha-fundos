# 🤝 Guia de Contribuição

Obrigado por considerar contribuir para a Plataforma de Angariação de Fundos!

## Como Contribuir

### 1. Fork e Clone

```bash
git clone https://github.com/seu-usuario/fundos.git
cd fundos
```

### 2. Instalar Dependências

```bash
# Instalar dependências do workspace
npm run install:all

# Ou individualmente
cd frontend && npm install
cd ../backend && npm install
```

### 3. Configurar Ambiente

Copie os arquivos `.env.example` e configure:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

### 4. Configurar Banco de Dados

```bash
cd backend
npx prisma migrate dev
npx prisma generate
```

### 5. Executar Aplicação

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

## Padrões de Código

### TypeScript

- Use tipos explícitos
- Evite `any`
- Use interfaces para objetos complexos

### Commits

Siga o padrão Conventional Commits:

```
feat: adiciona nova funcionalidade
fix: corrige bug
docs: atualiza documentação
style: formatação de código
refactor: refatoração
test: adiciona testes
chore: tarefas de manutenção
```

### Pull Requests

1. Crie uma branch descritiva: `feat/nova-funcionalidade`
2. Faça commits pequenos e frequentes
3. Escreva descrição clara do PR
4. Referencie issues relacionadas
5. Certifique-se de que os testes passam

## Estrutura do Projeto

```
fundos/
├── frontend/          # Aplicação React
│   ├── src/
│   │   ├── components/   # Componentes reutilizáveis
│   │   ├── pages/       # Páginas da aplicação
│   │   ├── services/    # Serviços de API
│   │   └── utils/       # Utilitários
├── backend/           # API Node.js
│   ├── src/
│   │   ├── routes/     # Rotas da API
│   │   ├── controllers/ # Lógica de negócio
│   │   ├── middleware/  # Middlewares
│   │   └── utils/       # Utilitários
└── docs/             # Documentação
```

## Testes

```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test
```

## Dúvidas?

Abra uma issue ou entre em contato com os mantenedores.

