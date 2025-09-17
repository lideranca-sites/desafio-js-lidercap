# Guia de Desenvolvimento

## Configuração Inicial

### Pré-requisitos

- Node.js 20+
- pnpm 8+
- Go 1.21+
- Git

### Instalação

```bash
# Clone o repositório
git clone git@github.com:lideranca-sites/lidercap.git
cd lidercap

# Instale as dependências
pnpm install

# Configure o ambiente (opcional para desenvolvimento local)
cp .npmrc.example .npmrc
export GITHUB_TOKEN=seu_token_do_github
```

## Comandos de Desenvolvimento

### Build

```bash
# Build de todos os projetos
npx nx run-many -t build

# Build de um projeto específico
npx nx build go-api
npx nx build node-api
```

### Testes

```bash
# Executar todos os testes
npx nx run-many -t test

# Teste de um projeto específico
npx nx test go-logger
npx nx test node-logger
```

### Linting

```bash
# Lint de todos os projetos
npx nx run-many -t lint

# Lint de um projeto específico
npx nx lint go-api
```

### Servir Aplicações

```bash
# Servir Go API
npx nx serve go-api

# Servir Node.js API
npx nx serve node-api
```

## Estrutura do Projeto

### Aplicações

- **`apps/go-api`**: API REST em Go com funcionalidades de tempo e saudação
- **`apps/node-api`**: API NestJS com endpoints básicos

### Bibliotecas

- **`libs/go-logger`**: Logger para projetos Go (protótipo)
- **`libs/node-logger`**: Logger para projetos Node.js (protótipo)
- **`libs/nestjs`**: Utilitários para NestJS

## Desenvolvimento de Bibliotecas

### Adicionando Nova Biblioteca

```bash
# Biblioteca Go
npx nx g @nx-go/nx-go:library nome-da-biblioteca --directory=libs/nome-da-biblioteca

# Biblioteca Node.js
npx nx g @nx/js:library nome-da-biblioteca --directory=libs/nome-da-biblioteca
```

### Configurando Dependências

As bibliotecas são referenciadas localmente durante o desenvolvimento:

```typescript
// Em apps/node-api/src/main.ts
import { LoggerFactory } from '@lidercap/node-logger';
```

## Release e Versionamento

### Release Manual

```bash
# Dry run para ver o que será feito
npx nx release --dry-run

# Executar release
npx nx release

# Publicar pacotes
npx nx release --publish
```

### Conventional Commits

Use conventional commits para versionamento automático:

```bash
# Feature
git commit -m "feat: add new functionality"

# Fix
git commit -m "fix: resolve issue with build"

# Breaking change
git commit -m "feat!: breaking change in API"
```

## GitHub Packages

### Configuração

1. Crie um Personal Access Token no GitHub com permissões de `packages:write`
2. Configure a variável de ambiente:
   ```bash
   export GITHUB_TOKEN=seu_token
   ```

### Publicação

Os pacotes são publicados automaticamente quando mudanças são merged para `master`. Para publicação manual:

```bash
npx nx release --publish
```

## Troubleshooting

### Problemas de Build

1. **Erro de resolução de módulos**: Verifique se o path mapping está correto no `tsconfig.base.json`
2. **Erro de webpack**: Verifique se os aliases estão configurados no `webpack.config.js`
3. **Erro de Go**: Verifique se o `go.mod` está configurado corretamente

### Problemas de Dependências

1. **pnpm install falha**: Verifique se o `.npmrc` está configurado corretamente
2. **Módulos não encontrados**: Execute `pnpm install` para atualizar o lockfile

## Contribuição

1. Crie uma branch a partir de `master`
2. Faça suas mudanças
3. Execute testes e linting
4. Crie um Pull Request
5. Após merge, o release será executado automaticamente
