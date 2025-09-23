# Desafio JS Lidercap

## Como Rodar

1. Clone o repositório:
   ```terminal
   git clone https://github.com/<seu-usuario>/desafio-js-lidercap.git
   cd desafio-js-lidercap
   ```
2. Instale as dependências:
   ```terminal
   npm install
   ```
3. Configure as variáveis de ambiente no arquivo `.env`:
   ```
   PORT=3000
   DATABASE_URL="file:./dev.db"
   JWT_SECRET="XXXXXX"
   ```
4. Inicialize o banco de dados com Prisma:
   ```terminal
   npx prisma migrate dev --name init
   ```
5. Compile o TypeScript:
   ```terminal
   npm run build
   ```
6. Execute a aplicação:
   ```terminal
   npm start
   ```
7. Para desenvolvimento com recarregamento automático:
   ```terminal
   npm run dev
   ```
8. Execute os testes:
   ```terminal
   npm test
   ```

## Estrutura do Projeto

- `prisma/`: Schema do Prisma com modelo `User`.
- `src/modules/auth/`: Endpoints de autenticação (`/login`, `/register`).
- `src/modules/users/`: CRUD de usuários.
- `src/middleware/`: Middlewares para validação (Zod) e autenticação (JWT).
- `src/tests/`: Testes unitários para `AuthService` e `UserService`.

## Endpoints

- **Autenticação**:
  - `POST /api/login`: Autentica um usuário (ex.: `{"email": "john@example.com", "password": "password123"}`).
  - `POST /api/register`: Registra um novo usuário (ex.: `{"name": "John Doe", "email": "john@example.com", "password": "password123"}`).
- **Usuários** (requer autenticação):
  - `GET /api/users`: Lista todos os usuários.
  - `GET /api/users/:id`: Busca um usuário por ID.
  - `POST /api/users`: Cria um novo usuário (ex.: `{"name": "John Doe", "email": "john@example.com", "password": "password123"}`).
  - `PATCH /api/users/:id`: Atualiza um usuário (ex.: `{"name": "Updated John"}`).
  - `DELETE /api/users/:id`: Soft delete de um usuário (marca com `deletedAt`).

## Banco de Dados

- Usa **Prisma** com **SQLite** (definido em `prisma/schema.prisma`).
- Para visualizar o banco:
  ```terminal
  npx prisma studio
  ```
