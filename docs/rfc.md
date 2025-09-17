# RFC: Monorepo Nx com APIs Multi-linguagem

## Resumo

Este RFC descreve a implementação de um monorepo Nx com suporte a múltiplas linguagens (Go e Node.js), incluindo aplicações, bibliotecas compartilhadas e sistema de release automatizado.

## Contexto

A necessidade de criar uma base sólida para desenvolvimento de múltiplas aplicações e bibliotecas em um monorepo organizado, com as bibliotecas de logging servindo como protótipos para futuras funcionalidades mais robustas.

## Decisões de Arquitetura

### 1. Estrutura do Monorepo

```
lidercap/
├── apps/
│   ├── go-api/          # Aplicação Go com funcionalidades básicas
│   └── node-api/        # Aplicação NestJS com endpoints
├── libs/
│   ├── go-logger/       # Biblioteca de logging para Go (protótipo)
│   ├── node-logger/     # Biblioteca de logging para Node.js (protótipo)
│   └── nestjs/          # Utilitários para NestJS
├── .github/workflows/   # GitHub Actions para release automatizado
└── docs/                # Documentação do projeto
```

### 2. Tecnologias Utilizadas

- **Nx**: Gerenciamento do monorepo
- **Go**: API REST com funcionalidades de tempo e saudação
- **Node.js/NestJS**: API com endpoints básicos
- **GitHub Packages**: Registry privado para publicação
- **Conventional Commits**: Versionamento semântico
- **GitHub Actions**: CI/CD automatizado

### 3. Sistema de Release

- **Versionamento automático** baseado em conventional commits
- **Changelogs automáticos** (workspace e por projeto)
- **Publicação automática** para GitHub Packages
- **Workflow GitHub Actions** para execução no merge para master

## Implementação

### Aplicações

#### Go API (`apps/go-api`)
- Funcionalidades de tempo e saudação
- Integração com logger personalizado
- Build e testes configurados

#### Node.js API (`apps/node-api`)
- Aplicação NestJS com endpoints básicos
- Integração com logger personalizado
- Configuração webpack para resolução de módulos locais

### Bibliotecas (Protótipos)

#### Go Logger (`libs/go-logger`)
- Logger básico com níveis (Info, Error, Debug)
- Prefixo personalizado para identificação
- Timestamp automático para logs de debug

#### Node.js Logger (`libs/node-logger`)
- Factory pattern para criação de loggers configuráveis
- Suporte a diferentes níveis de log
- Configuração flexível de formato e timestamp

#### NestJS Utilities (`libs/nestjs`)
- Decorators personalizados
- Guards para autenticação/autorização
- Utilitários reutilizáveis

### Infraestrutura

#### Configuração Nx
- Plugins para Go e Node.js
- Sistema de release automatizado
- Configuração de changelogs

#### GitHub Packages
- Registry privado configurado
- Autenticação via token
- Escopo `@lidercap/*` para desenvolvimento local

#### CI/CD
- Workflow GitHub Actions
- Build, teste e linting automatizados
- Release e publicação automáticos

## Benefícios

1. **Escalabilidade**: Base sólida para crescimento com múltiplas tecnologias
2. **Reutilização**: Bibliotecas compartilhadas reduzem duplicação
3. **Manutenibilidade**: Estrutura organizacional clara
4. **Automação**: Sistema de release reduz erros manuais
5. **Flexibilidade**: Suporte a múltiplas linguagens em um workspace

## Próximos Passos

1. Merge do PR para master
2. Execução automática do workflow de release
3. Publicação dos pacotes no GitHub Packages
4. Desenvolvimento de funcionalidades adicionais baseadas nos protótipos

## Conclusão

Esta implementação estabelece uma base sólida para desenvolvimento de múltiplas aplicações e bibliotecas em um monorepo organizado, com as bibliotecas de logging servindo como protótipos para futuras funcionalidades mais robustas.
