# User Management API

A high-performance, production-ready REST API built with Fastify, TypeScript, and Prisma for managing users and groups with advanced querying capabilities.

## Features

- 🚀 **High Performance**: Built on Fastify for blazing-fast HTTP handling
- 📊 **Database**: MySQL with Prisma ORM for type-safe database access
- 🔐 **Type Safety**: Full TypeScript coverage with strict mode
- ✅ **Validation**: Runtime schema validation with Zod
- 📖 **Pagination**: Offset-based pagination support
- 🔄 **Bulk Operations**: Efficient batch update capabilities
- 🎯 **Path Aliases**: Clean imports with `@/` prefix
- 🔍 **Developer Experience**: Hot reload with tsx, world-class linting

## Tech Stack

- **Runtime**: Node.js with TypeScript
- **Web Framework**: Fastify 5.x
- **Database**: MySQL (MariaDB compatible)
- **ORM**: Prisma 7.x with MariaDB adapter
- **Validation**: Zod 4.x
- **Dev Tools**: tsx, ESLint, Prettier

## Prerequisites

- Node.js >= 18.x
- pnpm >= 10.x
- MySQL/MariaDB >= 8.x

## Getting Started

### Installation

```bash
# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env

# Update .env with your database credentials
```

### Database Setup

```bash
# Generate Prisma Client
pnpm prisma:generate

# Run migrations
pnpm prisma:migrate

# Or create migration from schema changes
npx prisma migrate dev --name init
```

### Development

```bash
# Start development server with hot reload
pnpm dev

# Server will start at http://localhost:3003
```

### Production

```bash
# Build TypeScript
pnpm build

# Start production server
pnpm start
```

## Project Structure

```
.
├── app.ts                  # Fastify app configuration
├── server.ts              # Server entry point
├── config/                # Configuration files
│   └── env.ts            # Environment variables validation
├── db/                   # Database configuration
│   └── prisma.ts        # Prisma client setup
├── modules/             # Feature modules
│   ├── users/          # User management
│   │   ├── users.routes.ts
│   │   ├── users.service.ts
│   │   └── users.schemas.ts
│   └── groups/         # Group management
│       ├── groups.routes.ts
│       ├── groups.service.ts
│       └── groups.schemas.ts
├── shared/             # Shared utilities
│   ├── http/          # HTTP utilities
│   │   └── errors.ts
│   └── pagination/    # Pagination utilities
│       └── pagination.schema.ts
├── prisma/            # Database schema
│   └── schema.prisma
└── generated/         # Generated Prisma client
```

## API Endpoints

### Health Check

```http
GET /health
```

### Users

```http
GET /api/users?offset=<number>&limit=<number>
```
Get paginated list of users.

**Query Parameters:**
- `offset` (optional): Number of records to skip (default: 0)
- `limit` (optional): Number of records to return (default: 50, max: 100)

```http
PATCH /api/users/statuses
```
Bulk update user statuses (bonus feature).

**Request Body:**
```json
{
  "userIds": [1, 2, 3],
  "status": "active"
}
```

### Groups

```http
GET /api/groups?offset=<number>&limit=<number>
```
Get paginated list of groups with member counts.

**Query Parameters:**
- `offset` (optional): Number of records to skip (default: 0)
- `limit` (optional): Number of records to return (default: 50, max: 100)

```http
DELETE /api/groups/:groupId/users/:userId
```
Remove a user from a group.

## Environment Variables

See `.env.example` for all available configuration options.

Required variables:
- `PORT`: Server port (default: 3003)
- `DATABASE_HOST`: MySQL host
- `DATABASE_USER`: MySQL username
- `DATABASE_PASSWORD`: MySQL password
- `DATABASE_NAME`: Database name

## Database Schema

### Users
- `id`: Auto-incrementing primary key
- `name`: User's full name
- `email`: Unique email address
- `createdAt`: Timestamp of creation

### Groups
- `id`: Auto-incrementing primary key
- `name`: Group name
- `status`: Group status
- `createdAt`: Timestamp of creation

### User Groups (Join Table)
- `userId`: Foreign key to users
- `groupId`: Foreign key to groups
- Composite primary key on (userId, groupId)

## Error Handling

The API uses a unified error handling approach:

```typescript
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable message",
    "details": {} // Optional additional details
  }
}
```

Error codes:
- `VALIDATION_ERROR`: Invalid request data (400)
- `NOT_FOUND`: Resource not found (404)
- `INTERNAL_ERROR`: Server error (500)

## Development

### Code Style

This project uses ESLint and Prettier for code formatting:

```bash
# Lint code
pnpm lint

# Format code
pnpm format
```

### Path Aliases

The project uses TypeScript path aliases for cleaner imports:

```typescript
// ✅ Good
import { prisma } from '@/db/prisma.ts'

// ❌ Avoid
import { prisma } from '../../db/prisma.ts'
```

## Scripts

- `pnpm dev`: Start development server with hot reload
- `pnpm build`: Build for production
- `pnpm start`: Start production server
- `pnpm prisma:generate`: Generate Prisma Client
- `pnpm prisma:migrate`: Run database migrations
- `pnpm lint`: Lint code with ESLint
- `pnpm format`: Format code with Prettier

## Performance Considerations

- **Connection Pooling**: Configured with 5 concurrent connections
- **Offset Pagination**: Simple and effective pagination for datasets
- **Query Optimization**: Prisma queries optimized with proper indexing
- **Type Safety**: Zero runtime overhead from TypeScript

## Contributing

1. Follow the existing code style
2. Write type-safe code
3. Add proper error handling
4. Update documentation as needed
5. Test your changes thoroughly

## License

ISC

## Support

For issues and questions, please open an issue in the repository.
