# Todo Manager API

This is a REST API for managing tasks, built with Express, PostgreSQL and Prisma. Users register and login with JWT authentication, and each user can only see and manage their own tasks.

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

These are the steps I used for running the project todo-manger-api as it appears on Github and to make the changes that final project the requires.

1. Pull the latest repository and open the folder:

   ```bash
   git pull // this would be from remote https://github.com/SimbaMandi/todo-manager-api.git
   create and switch to a feature branch in this case called - postgres-migration
   ```

2. Install PostgreSQL and create a database named `todo_manager_db`.
3. Install the project's packages (listed in `package.json`): `npm install`
4. Copy `.env.example` to `.env` and fill in your values: `cp .env.example .env`
5. Run the migrations: `npx prisma migrate dev`
6. Generate the Prisma client: `npx prisma generate`
7. Start the server: `npm run dev`

The API runs at `http://localhost:3000`.

### Removed

- The `mongoose` package, uninstalled with `npm uninstall mongoose`.
- `config/db.js`, which connected to MongoDB Atlas with `mongoose.connect()` and a hardcoded connection string.
- `models/Task.js`, the Mongoose schema for tasks.
- `controllers/taskControllers.js`, which used Mongoose methods such as `Task.find()` and `Task.findById()`.
- The old `server.js`, which held every route in one file. It was replaced by a small `index.js` and the files in `src/`.

## Environment variables

| Variable | Description |
|---|---|
| DATABASE_URL | PostgreSQL connection string |
| NODE_ENV | Optional. `development` shows SQL query logs and full errors. `production` enables HTTPS-only cookies and hides internal errors |
| PORT | Optional. The port the server listens on. Defaults to 3000 |
| JWT_SECRET | Secret used to sign tokens. Generate one with `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"` |
| JWT_EXPIRES_IN | Token lifetime, for example `1h` |

## Authentication

Register or log in to receive a token. The response looks like this:

```json
{
  "status": "success",
  "data": {
    "user": { "id": 1, "name": "John Doe", "email": "john@example.com" },
    "token": "eyJhbGciOi..."
  }
}
```

Send the token with every task request in the header:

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

Use the VS Code REST Client extension.

1. Open `auth.rest` and send the register and login requests.
2. Copy the `token` from the response into the `@token` line at the top of `tasks.rest`.
3. Send the task requests.

## Troubleshooting

| Problem | Cause | Fix |
|---|---|---|
| `P1013: The provided database string is invalid` | `DATABASE_URL` does not start with `postgresql://` | Check `.env`. It must look like `postgresql://USER:PASSWORD@localhost:5432/todo_manager_db?schema=public` |
| `Drift detected: Your database schema is not in sync with your migration history` | The database already contains tables from another project | Use a new, empty database named `todo_manager_db`. In development only, `npx prisma migrate reset` clears it (this deletes all data) |
| `@prisma/client did not initialize yet` or `Named export 'PrismaClient' not found` | The Prisma client has not been generated | Run `npx prisma generate`, then restart the server |
| `401 No token provided` on `/tasks` routes | Task routes require authentication | Log in, then send the header `Authorization: Bearer <token>` |
| `EADDRINUSE: address already in use :::3000` | Another program is using port 3000 | Stop that program, or set `PORT` in `.env |
`typos` making sure spelling matching througout the code and the righ brackets and punctuation marks are used

## Migration from MongoDB and Mongoose

This project started as a Todo Manager API built with Express, Mongoose and MongoDB Atlas. For the final challenge it was migrated to PostgreSQL and Prisma.

### What replaced it

| MongoDB and Mongoose | PostgreSQL and Prisma |
|---|---|
| `mongoose.connect()` in `config/db.js` | `prisma.$connect()` in `src/config/db.js` |
| Connection string written in the code | `DATABASE_URL` in `.env` |
| Schema in `models/Task.js` | `Task` and `User` models in `prisma/schema.prisma` |
| `Task.find()` | `prisma.task.findMany()` |
| `Task.findById()` | `prisma.task.findFirst()` |
| `Task.create()` | `prisma.task.create()` |
| `Task.findByIdAndUpdate()` | `prisma.task.update()` |
| `Task.findByIdAndDelete()` | `prisma.task.delete()` |
| `{ timestamps: true }` | `createdAt` and `updatedAt` fields |
| Priority values `low`, `medium`, `high` | Enum `LOW`, `MEDIUM`, `HIGH` |

### Notes for API users

- Ids are now numbers called `id`, not the strings called `_id`.
- Errors use the shape `{ "error": "message" }` instead of `{ "message": "..." }`. Validation errors return a list: `{ "errors": [ { "key": "title", "message": "..." } ] }`.
- `DELETE /tasks/:id` returns `204 No Content` instead of `200` with a message.
- All `/tasks` routes now require a token.

The earlier MongoDB version is still in the repository's commit history.

## Differences from the course material

This project follows Alain's lectures and the week 11 and 12 slides, with a few additions to meet the final challenge:

- A `services/` layer holds the database queries, so controllers only handle requests and responses.
- Tasks use `completed` and `priority` fields, as the challenge specifies, instead of the `status` enum from the lessons.
- Every task query is limited to the logged-in user, so users can only access their own tasks.
- Zod validation also covers registration and login.
- Status codes are more specific: 409 for an existing email and 401 for wrong credentials.
- A global error handler returns JSON for unknown routes and unexpected errors.

## Excluded 

- `Seed` the database. This would have included ../prisma/seed.js and additions to the package.json

"scripts": {
  "dev": "nodemon index.js",
  "seed:tasks": "node prisma/seed.js"
} 

I would then `run npm run seed:tasks` this ensures that the we seed the tasks table.

## Acknowledgements

I was able to build with guidance from Alain's lectures and my facilitator, Elie.

`SimbaMandi`

