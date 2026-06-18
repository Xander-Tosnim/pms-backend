# PMS — Property Management System (Backend)

A prototype backend for a property management system built with NestJS, PostgreSQL, and Prisma.

---

## Tech Stack

- **NestJS** — backend framework
- **PostgreSQL** — database
- **Prisma 7** — ORM
- **JWT** — authentication
- **bcrypt** — password hashing

---

## Getting Started

### Prerequisites

- Node.js v18+
- PostgreSQL running locally

### Installation

```bash
git clone <repo-url>
cd pms-backend
npm install
```

### Environment Setup

Create a `.env` file in the root directory:

```env
DATABASE_URL="postgresql://postgres:yourpassword@localhost:5432/pms"
JWT_SECRET="your-secret-here"
```

### Database Setup

```bash
npx prisma migrate dev
npx prisma generate

# seed
npx prisma db seed
```

### Run the App

```bash
# development
npm run start:dev

# production
npm run start:prod
```

App runs on `http://localhost:3000`

---

## API Endpoints

### Auth

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/auth/register` | Register a new user | No |
| POST | `/auth/login` | Login and get JWT token | No |
| GET | `/auth/me` | Get current user info | Yes |

### Property

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/property` | Create a new property | Yes |
| GET  | `/property` | Get all properties    | Yes |
| GET  | `/property/:properyId` | Get details on property | Yes |

### Member

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/member/:propertyId` | Add a member to a property | Yes |
| GET | `/member/:propertyId` | Get all members of a property | Yes |
| POST | `/member` | Get user info to create a member | Yes |
| GET | `/member` | Get all members of owned properties | Yes |

> **Auth: Yes** means a Bearer token is required in the Authorization header.

---

## Request Examples

### Register
```json
POST /auth/register
{
  "name": "John Doe",
  "phone": "+1234567890",
  "email": "john@example.com",
  "password": "password123"
}
```

### Create Property
```json
POST /property
Authorization: Bearer <token>
{
  "name": "Sunrise Apartments",
  "location": "Dhaka, Bangladesh",
  "size": "1200 sqft",
  "type": "RESIDENTIAL",
  "description": "Optional description"
}
```

### Add Member
```json
POST /member/:propertyId
Authorization: Bearer <token>
{
  "userId": "<user-id>",
  "rentAmount": 1200,
  "role": "TENANT"
}
```

### Get User Info To Add Member
```json
POST /member/:propertyId
Authorization: Bearer <token>
{
  "email": "john@example.com"
}
```

### Available Member Roles
`OWNER` `MANAGER` `TENANT` `CARETAKER` `GUARD` `JANITOR`

### Available Property Types
`RESIDENTIAL` `COMMERCIAL` `INDUSTRIAL` `SPECIAL_PURPOSE`

---

## Project Structure

```
src/
├── auth/           → authentication (register, login, JWT guard)
├── member/         → property membership management
├── prisma/         → database service
├── property/       → property management
└── generated/      → prisma generated client (auto-generated)
```

---

*This is a prototype. More features coming soon.*