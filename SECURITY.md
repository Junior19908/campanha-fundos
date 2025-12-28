# 🔒 Segurança e LGPD

## Medidas de Segurança Implementadas

### 1. Autenticação e Autorização

- **JWT Tokens**: Tokens com expiração configurável
- **Hash de Senhas**: Bcrypt com salt rounds configurável
- **Middleware de Autenticação**: Proteção de rotas sensíveis
- **Role-based Access Control**: Diferenciação entre USER e ADMIN

### 2. Proteção de Dados

- **HTTPS Obrigatório**: Todas as comunicações criptografadas
- **Validação de Inputs**: Zod schemas para validação rigorosa
- **Sanitização**: Prevenção contra XSS e injection
- **SQL Injection**: Proteção via Prisma ORM

### 3. Rate Limiting

- Limite de requisições por IP
- Janela de tempo configurável
- Proteção contra DDoS e brute force

### 4. Headers de Segurança

- Helmet.js configurado
- Content Security Policy
- XSS Protection
- Frame Options

### 5. CORS

- Configuração restritiva
- Apenas origens permitidas
- Credenciais controladas

## Conformidade LGPD

### Direitos do Titular

1. **Acesso aos Dados**
   - Endpoint: `GET /api/users/me`
   - Usuário pode visualizar seus próprios dados

2. **Correção de Dados**
   - Endpoint: `PUT /api/users/me`
   - Usuário pode atualizar nome e email

3. **Exclusão de Dados (Direito ao Esquecimento)**
   - Implementar endpoint: `DELETE /api/users/me`
   - Excluir todos os dados pessoais
   - Anonimizar doações (manter histórico financeiro)

4. **Portabilidade**
   - Exportar dados em formato JSON
   - Endpoint futuro: `GET /api/users/me/export`

### Consentimento

- Checkbox de aceite de termos no registro
- Política de privacidade acessível
- Consentimento explícito para uso de dados

### Dados Coletados

1. **Dados de Cadastro**
   - Nome, email, senha (hashed)
   - Finalidade: Autenticação e identificação

2. **Dados de Doação**
   - Nome do doador (opcional)
   - Email (opcional, obrigatório para cartão)
   - Valor da doação
   - Finalidade: Processamento de pagamento e transparência

3. **Dados de Campanha**
   - Título, descrição, imagens
   - Finalidade: Apresentação pública da causa

### Retenção de Dados

- Dados de usuário: enquanto a conta estiver ativa
- Dados de doação: 5 anos (conformidade fiscal)
- Logs: 90 dias

### Compartilhamento de Dados

- **Stripe**: Dados de pagamento (conforme política Stripe)
- **Provedor de Email**: Para envio de notificações
- **Nenhum dado é vendido ou compartilhado com terceiros**

## Boas Práticas

### Desenvolvimento

- Nunca commitar credenciais
- Usar variáveis de ambiente
- Validação em todas as entradas
- Logs sem dados sensíveis

### Produção

- HTTPS obrigatório
- Secrets em variáveis de ambiente
- Backup regular do banco
- Monitoramento de segurança
- Atualizações de dependências

## Incidentes de Segurança

### Procedimento

1. Identificar e isolar o incidente
2. Avaliar impacto
3. Corrigir vulnerabilidade
4. Notificar usuários afetados (se necessário)
5. Documentar lições aprendidas

### Contato

Para reportar vulnerabilidades: security@fundos.com

## Checklist de Segurança

- [x] HTTPS configurado
- [x] Senhas hasheadas
- [x] JWT com expiração
- [x] Rate limiting
- [x] Validação de inputs
- [x] CORS configurado
- [x] Headers de segurança
- [x] Política de privacidade
- [x] Termos de uso
- [ ] Auditoria de segurança (pendente)
- [ ] Penetration testing (pendente)
- [ ] Backup automatizado (pendente)

