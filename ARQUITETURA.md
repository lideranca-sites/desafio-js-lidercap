# Decisões Arquiteturais

## Arquitetura Adotada

- **Arquitetura Modular**: O sistema é organizado em módulos independentes (`auth`, `users`), cada um com suas próprias camadas (controllers, services, repositories, types). Isso promove isolamento de domínios, facilitando manutenção e escalabilidade.

## Princípios SOLID

- **SRP (Single Responsibility Principle)**: Cada módulo e camada tem uma responsabilidade única (ex.: `auth` lida com login/registro, `users` com CRUD de usuários).
- **DIP (Dependency Inversion Principle)**: Dependências são injetadas via construtores, promovendo flexibilidade e testabilidade.

## Tecnologias Utilizadas

- **Node.js + Express**: Para criar a API RESTful.
- **TypeScript**: Para tipagem estática e robustez.
- **Prisma**: ORM para acesso a dados, configurado com SQLite.
- **Zod**: Para validação de entrada em todos os módulos.
- **JWT e bcrypt**: Para autenticação segura.
- **Jest**: Para testes unitários e de integração.

## Estrutura de Pastas

- `prisma/`: Schema do Prisma com modelos `User`, `Product`.
- `src/modules/auth/`: Gerencia autenticação (login, registro).
- `src/modules/users/`: Gerencia usuários (CRUD).
- `src/middleware/`: Middlewares de validação (Zod) e autenticação (JWT).
- `src/tests/`: Testes organizados por módulo.

## Integrações

- **Prisma**: Facilita o acesso a dados com tipos automáticos e schema declarativo.
- **Zod**: Valida entradas em todos os módulos, com esquemas definidos em `types/`.
- **JWT**: Gera tokens para autenticação, usados em endpoints protegidos.
- **bcrypt**: Hashea senhas para armazenamento seguro.

## Soft Delete

- O modelo User inclui um campo deletedAt (tipo DateTime?) para marcar usuários como deletados sem removê-los do banco.
- Métodos de busca (findAll, findById, findByEmail) filtram usuários com deletedAt: null.
- O método delete atualiza o campo deletedAt com a data atual.

## Possíveis Melhorias
- Adicionar endpoint para restaurar usuários soft-deleted.
- Adicionar testes de integração para os endpoints com supertest.
- Migrar para PostgreSQL ou MongoDB para cenários de produção.
- Adicionar refresh tokens para autenticação.
- Implementar logging em todos os módulos.
- Configurar CI/CD com GitHub Actions.
