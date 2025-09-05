# API de Usuários, Posts e Comentários

Uma API REST moderna desenvolvida com NestJS seguindo os princípios da Arquitetura Hexagonal e Clean Architecture. O sistema gerencia usuários, posts e comentários com uma estrutura modular e escalável.

## 🚀 Tecnologias

- **NestJS** - Framework Node.js para construção de aplicações server-side
- **TypeScript** - Superset do JavaScript com tipagem estática
- **Node.js** - Runtime JavaScript
- **Jest** - Framework de testes
- **ESLint** - Linting e análise estática de código
- **Prettier** - Formatação automática de código

## 📋 Pré-requisitos

- Node.js (versão 18 ou superior)
- pnpm (gerenciador de pacotes)

## 🔧 Instalação

1. Clone o repositório:

```bash
git clone <url-do-repositorio>
cd desafio-js-lidercap
```

2. Instale as dependências:

```bash
pnpm install
```

3. Execute a aplicação em modo de desenvolvimento:

```bash
pnpm run start:dev
```

A aplicação estará disponível em `http://localhost:3000`

## 📚 Scripts Disponíveis

```bash
# Desenvolvimento
pnpm run start:dev      # Inicia em modo desenvolvimento com hot reload

# Testes
pnpm run test           # Executa testes unitários
pnpm run test:watch     # Executa testes em modo watch
pnpm run test:cov       # Executa testes com coverage
pnpm run test:e2e       # Executa testes end-to-end

# Qualidade de Código
pnpm run lint           # Executa ESLint
pnpm run format         # Formata código com Prettier
```

## 🛠️ API Endpoints

### Usuários

| Método | Endpoint               | Descrição                                                  |
| ------ | ---------------------- | ---------------------------------------------------------- |
| GET    | `/users/:userId/posts` | Lista todos os posts de um usuário                         |
| GET    | `/users/:userId/full`  | Retorna dados completos do usuário com posts e comentários |

### Posts

| Método | Endpoint                  | Descrição                            |
| ------ | ------------------------- | ------------------------------------ |
| GET    | `/posts/user/:userId`     | Lista posts de um usuário específico |
| GET    | `/posts/:postId/comments` | Lista comentários de um post         |

### Comentários

| Método | Endpoint            | Descrição                               |
| ------ | ------------------- | --------------------------------------- |
| GET    | `/comments/:postId` | Lista comentários de um post específico |

## 📖 Exemplos de Uso

### Buscar posts de um usuário

```bash
curl http://localhost:3000/users/1/posts
```

**Resposta:**

```json
[
  {
    "postId": 101,
    "title": "My first post",
    "userId": 1
  },
  {
    "postId": 102,
    "title": "Travel photos",
    "userId": 1
  }
]
```

### Buscar dados completos do usuário

```bash
curl http://localhost:3000/users/1/full
```

**Resposta:**

```json
{
  "user": {
    "id": 1,
    "name": "Alice"
  },
  "posts": [
    {
      "postId": 101,
      "title": "My first post"
    }
  ],
  "commentsOnFirstPost": [
    {
      "commentId": 101,
      "text": "Great post!"
    }
  ]
}
```

### Buscar comentários de um post

```bash
curl http://localhost:3000/posts/101/comments
```

**Resposta:**

```json
[
  {
    "commentId": 101,
    "text": "Great post!",
    "postId": 101
  },
  {
    "commentId": 102,
    "text": "Very interesting!",
    "postId": 101
  }
]
```

## 🏗️ Arquitetura

O projeto segue a **Arquitetura Hexagonal** (Ports and Adapters) com as seguintes camadas:

### Estrutura de Pastas

```
src/
├── app.module.ts              # Módulo raiz da aplicação
├── main.ts                    # Ponto de entrada da aplicação
└── modules/
    ├── users/                 # Módulo de usuários
    │   ├── user.module.ts
    │   ├── domain/            # Entidades e interfaces
    │   ├── application/       # Use cases, services e DTOs
    │   ├── infrastructure/    # Implementações de repositórios
    │   └── interface/         # Controllers HTTP
    ├── posts/                 # Módulo de posts
    └── comments/              # Módulo de comentários
```

### Camadas da Arquitetura

- **Domain**: Entidades e regras de negócio puras
- **Application**: Use cases, serviços e DTOs
- **Infrastructure**: Implementações de repositórios e integrações
- **Interface**: Controllers e adaptadores HTTP

### Princípios Aplicados

- **SOLID**: Cada classe tem responsabilidade única
- **Clean Architecture**: Dependências apontam para o centro (domínio)

## 📝 Dados de Exemplo

A aplicação utiliza dados em memória para demonstração:

**Usuários:**

- ID: 1, Nome: "Alice"
- ID: 2, Nome: "Bob"

**Posts:**

- Usuário 1: "My first post", "Travel photos"
- Usuário 2: "Cooking tips"

**Comentários:**

- Post 101: "Great post!", "Very interesting!"
- Post 102: "Amazing photos!"

## 🔍 Validação e Tratamento de Erros

- Validação de parâmetros usando `ParseIntPipe`
- Tratamento de erros com `NotFoundException`
- Respostas HTTP padronizadas
- Logs estruturados para debugging

## 📄 Documentação Adicional

- [ARQUITETURA.md](./ARQUITETURA.md) - Documentação detalhada da arquitetura

## 👥 Autor

Desenvolvido como parte do desafio técnico Lidercap.
