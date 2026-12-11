Todo Manager API

A RESTful backend API for managing personal tasks, built with Node.js, Express, PostgreSQL, and Prisma ORM. It features JWT-based authentication stored in HTTP-only cookies, request validation with Zod, and a modular, layered architecture.

Features

• User Authentication: Secure registration, login, and logout using bcryptjs password hashing and JSON Web Tokens (JWT) delivered via HTTP-only cookies.
• Task CRUD Operations: Create, read, update, and delete tasks with priority levels (LOW, MEDIUM, HIGH) and completion statuses.
• User-Scoped Authorization: Protected routes ensure authenticated users can only view and manage their own tasks.
• Request Validation: Incoming request bodies and parameters are validated using Zod schemas.
• Layered Architecture: Clean separation of concerns across routes, controllers, services, middleware, validators, and database configuration.

Tech Stack

• Runtime & Framework: Node.js, Express
• Database: PostgreSQL (todo_manager_db)
• ORM: Prisma
• Authentication: jsonwebtoken, bcryptjs, cookie-parser
• Validation: Zod