# Todo App — Backend #1 (Authentication & Security)

Authentication service for the Todo App backend. This module is responsible for user registration, login, password security, JWT authentication, and protected routes.

---

# Features

- User Registration
- User Login
- Password Hashing with bcrypt
- JWT Authentication
- Protected Routes
- Authentication Middleware
- Input Validation
- Current Authenticated User Endpoint (`/api/auth/me`)

---

# Technologies

- Node.js
- Express.js
- PostgreSQL
- Prisma ORM
- JWT (jsonwebtoken)
- bcrypt
- express-validator
- dotenv
- cors
- helmet
- morgan

---

# Project Structure

```text
backend/
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── authController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   └── authRoutes.js
│   ├── services/
│   │   └── authService.js
│   ├── validators/
│   │   └── authValidator.js
│   ├── utils/
│   │   └── jwt.js
│   ├── app.js
│   └── server.js
├── .env.example
├── package.json
├── API.md
└── README.md
```

---

# Installation

Clone the repository:

```bash
git clone <repository-url>
```

Go to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create an environment file:

```bash
cp .env.example .env
```

Update your database connection:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/todo_db"
JWT_SECRET="your-secret-key"
JWT_EXPIRES_IN="7d"
```

Run Prisma migrations:

```bash
npx prisma migrate dev --name init
```

Generate Prisma Client:

```bash
npx prisma generate
```

Start the development server:

```bash
npm run dev
```

---

# Environment Variables

Example:

```env
PORT=5000
NODE_ENV=development

DATABASE_URL="postgresql://username:password@localhost:5432/todo_db"

JWT_SECRET="your-secret-key"
JWT_EXPIRES_IN="7d"

BCRYPT_SALT_ROUNDS=10

CLIENT_URL="http://localhost:3000"
```

---

# API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get authenticated user |

For detailed request and response examples, see **API.md**.

---

# Authentication

Protected routes require the following header:

```http
Authorization: Bearer <JWT_TOKEN>
```

JWT is generated after a successful login and must be included in every authenticated request.

---

# Validation Rules

### Email

- Required
- Must be a valid email address
- Must be unique

### Password

- Required
- Minimum 6 characters
- Stored as a bcrypt hash

---

# Security

- Password hashing with bcrypt
- JWT authentication
- Authentication middleware
- Protected API endpoints
- Environment variables for secrets
- Input validation

---

# HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 409 | Conflict |
| 500 | Internal Server Error |

---

# Git Workflow

```
main
 └── dev
      └── feature/backend-auth
```

### Commit Convention

Examples:

```text
feat(auth): add register endpoint
feat(auth): implement login endpoint
feat(auth): add jwt authentication
fix(auth): validate email format
docs(auth): update API documentation
refactor(auth): simplify token generation
```

---

# Testing

Authentication endpoints can be tested using:

- Postman
- Bruno

Test scenarios:

- Successful registration
- Duplicate email registration
- Successful login
- Invalid password
- Missing token
- Invalid JWT
- Get authenticated user

---

# API Documentation

See:

```
API.md
```

---

# Author

**Backend Developer #1 — Authentication & Security**

---

# License

MIT