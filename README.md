# Todo Manager API

A REST API for managing tasks, built with Express, PostgreSQL and Prisma. Users register and log in with JWT authentication, and each user can only see and manage their own tasks.

## Tech stack

- Node.js and Express
- PostgreSQL with Prisma ORM
- JWT authentication and bcryptjs password hashing
- Zod request validation
- CORS

## Project structure

```
src/
  config/        database connection
  controllers/   request and response handling
  middleware/    auth, validation, logging and error handling
  routes/        URL to controller mapping
  services/      database queries and business logic
  utils/         token generation
  validators/    Zod schemas
prisma/          schema and migrations
index.js         app entry point
```

## Getting started

1. Make sure the repository and project folder are in line:
   `cd todo-manager-api`then `git pull <https://github.com/SimbaMandi/todo-manager-api.git>`
   `git switch postgres-migration`
2. Install PostgreSQL and create a database named `todo_manager_db`.
3. Install the project's packages (listed in `package.json`): `npm install`
4. Copy `.env.example` to `.env` and fill in your values.
5. Run the migrations: `npx prisma migrate dev`
6. Generate the Prisma client: `npx prisma generate`
7. Start the server: `npm run dev`

The API runs at `http://localhost:3000`.

## Environment variables

| Variable | Description |
|---|---|
| DATABASE_URL | PostgreSQL connection string |
| NODE_ENV | Optional. `development` shows SQL query logs and full errors. `production` enables HTTPS-only cookies and hides internal errors |
| JWT_SECRET | Secret used to sign tokens |
| JWT_EXPIRES_IN | Token lifetime, for example `1h` |

## Authentication

Register or log in to receive a token. Send it with every task request in the header:

`Authorization: Bearer <token>`

## Endpoints

### Auth

| Method | Route | Description | Status codes |
|---|---|---|---|
| POST | /auth/register | Create an account | 201, 400, 409 |
| POST | /auth/login | Log in and get a token | 200, 400, 401 |
| POST | /auth/logout | Clear the auth cookie | 200 |

### Tasks (token required)

| Method | Route | Description | Status codes |
|---|---|---|---|
| POST | /tasks | Create a task | 201, 400, 401 |
| GET | /tasks | List your tasks | 200, 401 |
| GET | /tasks/:id | Get one of your tasks | 200, 400, 401, 404 |
| PUT | /tasks/:id | Update one of your tasks | 200, 400, 401, 404 |
| DELETE | /tasks/:id | Delete one of your tasks | 204, 400, 401, 404 |

### Task fields

| Field | Type | Notes |
|---|---|---|
| title | string | Required |
| description | string | Optional |
| completed | boolean | Optional, defaults to false |
| priority | LOW, MEDIUM or HIGH | Optional, defaults to MEDIUM |

## Testing

Use the VS Code REST Client extension with `auth.rest` and `tasks.rest`.

## Troubleshooting

| Problem | Cause | Fix |
|---|---|---|
| `P1013: The provided database string is invalid` | `DATABASE_URL` does not start with `postgresql://` | Check `.env`. It must look like `postgresql://USER:PASSWORD@localhost:5432/todo_manager_db?schema=public` |
| `Drift detected: Your database schema is not in sync with your migration history` | The database already contains tables from another project | Use a new, empty database named `todo_manager_db`. In development only, `npx prisma migrate reset` clears it (this deletes all data) |
| `@prisma/client did not initialize yet` or `Named export 'PrismaClient' not found` | The Prisma client has not been generated | Run `npx prisma generate`, then restart the server |
| `401 No token provided` on `/tasks` routes | Task routes require authentication | Log in, then send the header `Authorization: Bearer <token>` |
| `EADDRINUSE: address already in use :::3000` | Another program is using port 3000 | Stop that program, or set `PORT` in `.env` |

## Clusion 

The REST API for managing tasks, built with Express, PostgreSQL and Prismais working as intended althoug some code and folder structure has changed from the what was taught in the last 2 weeks, it was only to enable me to use the tools handed to me through Alain's lectures and advice form mt facilitator ELie to make the best possile api that meet the challenge. 

`simba_mandi`

