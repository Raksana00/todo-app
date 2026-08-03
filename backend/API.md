# API Documentation — Auth (Huseyn Gahramanov)

## POST /api/auth/register

Creates a new user account.

### Request Body

```json
{
  "email": "user@example.com",
  "password": "securePass123"
}
```

### Response (201)

```json
{
  "success": true,
  "data": {
    "id": 1,
    "email": "user@example.com",
    "createdAt": "2026-07-30T19:44:00.000Z"
  }
}
```

### Errors

- **400** — Validation error (email/password empty or invalid format)
- **409** — Email already exists

---

## POST /api/auth/login

Authenticates user and returns JWT token.

### Request Body

```json
{
  "email": "user@example.com",
  "password": "securePass123"
}
```

### Response (200)

```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "id": 1,
      "email": "user@example.com"
    }
  }
}
```

### Errors

- **400** — Validation error
- **401** — Invalid email or password

---

## GET /api/auth/me

Returns currently authenticated user data.

### Headers

```http
Authorization: Bearer <token>
```

### Response (200)

```json
{
  "success": true,
  "data": {
    "id": 1,
    "email": "user@example.com"
  }
}
```

### Errors

- **401** — No token or invalid token

---

# Todo App — Backend

## Technologies

- Node.js
- Express.js
- PostgreSQL
- Prisma
- JWT
- bcrypt

## Setup

```bash
cd backend
npm install
cp .env.example .env
# Update DATABASE_URL in .env file
npx prisma migrate dev --name init
npm run dev
```

## Environment Variables

See: `.env.example`

## API Documentation

See: `API.md`

## Project Structure

```text
src/
├── config/         # Database config
├── controllers/    # Request/response handling
├── middleware/     # Auth, error handling
├── routes/         # Route definitions
├── services/       # Business logic
├── validators/     # Input validation
├── utils/          # JWT utilities
├── app.js          # Express app
└── server.js       # Entry point
```

## Git Workflow

```
main
 └── dev
      └── feature/backend-auth
```

## Author

**Backend Developer #1 — Authentication & Security**
