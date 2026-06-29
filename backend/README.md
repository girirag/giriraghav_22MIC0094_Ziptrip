# Backend — Todo API

This folder contains the Node.js Express backend for the Todo application.

## API endpoints

- `GET /api/todos` — List all todos.
- `GET /api/todos/:id` — Get a todo by id.
- `POST /api/todos` — Create a new todo.
- `PUT /api/todos/:id` — Update an existing todo.
- `DELETE /api/todos/:id` — Remove a todo.

## Data persistence

Todos are stored in `todos.json` and updated on every create, update, or delete.

## Run backend

```bash
cd backend
npm install
npm run dev
```
