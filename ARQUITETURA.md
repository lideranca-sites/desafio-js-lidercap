# Arquitetura do Sistema

## Camadas

### Camada de Domínio

- **Entidades**: Representam os objetos de negócio e suas regras de negócio.
- **Interface**: Definem as interfaces para persistência de dados.

### Camada de Aplicação

- **Serviços**: Contêm a lógica de negócio complexa.
- **DTOs**: Objetos usados para transferência de dados entre camadas.

### Camada de Infraestrutura

- **Repositórios**: Implementam as interfaces do domínio, usando tecnologias como bancos de dados.

### Camada de Interface

- **Controllers**: Gerenciam as requisições HTTP e retornam respostas.

## Fluxo de Dados

1. A interface recebe uma requisição.
2. O controller mapeia a requisição para um caso de uso.
3. O caso de uso chama um serviço.
4. O serviço chama um repositório para persistência ou recuperação de dados.
5. O repositório interage com a camada de infraestrutura, como bancos de dados.
6. O resultado é retornado ao serviço, que o processa conforme necessário.
7. O controller retorna uma resposta HTTP ao cliente.

# Estrutura do projeto

```bash
src/
├── app.module.ts              # Módulo raiz da aplicação
├── main.ts                    # Ponto de entrada da aplicação
└── modules/
    ├── users/                 # Módulo de usuários
    │   ├── user.module.ts
    │   ├── domain/            # Entidades e interfaces do domínio
    │   ├── application/       # Casos de uso, DTOs e serviços de aplicação
    │   ├── infrastructure/    # Repositórios, implementações e adaptadores
    │   └── interface/         # Controllers, resolvers ou REST endpoints
    ├── posts/                 # Módulo de posts
    │   └── post.module.ts
    └── comments/              # Módulo de comentários
        └── comment.module.ts
```
