# HelpDesk Mobile

Aplicação mobile do sistema **HelpDesk**, desenvolvida com **React Native e TypeScript** para gerenciamento de chamados em dispositivos móveis.

O aplicativo consome a mesma API utilizada pela aplicação Web, oferecendo no ambiente mobile as funcionalidades do sistema HelpDesk.

## Funcionalidades

### Administrador
- Gerenciamento de chamados
- Gerenciamento de técnicos
- Gerenciamento de clientes

### Técnico
- Visualização de chamados atribuídos

### Cliente
- Abertura de novos chamados
- Acompanhamento do status dos chamados
- Visualização do histórico de chamados

### Geral
- Autenticação de usuários
- Controle de acesso por perfil
- Integração com API REST
- Formulários com validação
- Interfaces adaptadas para dispositivos móveis

## Tecnologias

- React Native
- TypeScript
- React Query
- React Hook Form
- Zod

## Decisões técnicas

**React Query**  
Utilizado para gerenciamento das requisições e dos dados provenientes da API.

**React Hook Form + Zod**  
Utilizados para gerenciamento e validação dos formulários da aplicação.

**TypeScript**  
Utilizado para tipagem dos dados e maior segurança durante o desenvolvimento.

## Ecossistema HelpDesk

```text
                  ┌── HelpDesk Web
                  │   React + TypeScript
                  │
HelpDesk API ─────┤
                  │
                  └── HelpDesk Mobile
                      React Native + TypeScript
```

- **Web:** React + TypeScript
- **Mobile:** React Native + TypeScript
- **API:** Node.js + Fastify + TypeScript + PostgreSQL

## Repositórios

- [HelpDesk Web](https://github.com/guilhermeborim/helpdesk-web)
- [HelpDesk API](https://github.com/guilhermeborim/helpdesk-api)
- [HelpDesk Mobile](https://github.com/guilhermeborim/helpdesk-app)

## Executando o projeto

```bash
git clone COLOQUE-O-LINK-DESTE-REPOSITORIO
cd NOME-DO-REPOSITORIO
npm install
```

Depois, execute o projeto de acordo com o ambiente configurado no aplicativo.

## Autor

**Guilherme Borim**

- [LinkedIn](https://www.linkedin.com/in/guilhermeborim)
- [GitHub](https://github.com/guilhermeborim)
