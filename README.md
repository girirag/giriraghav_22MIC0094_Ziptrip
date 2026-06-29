# Todo Application Challenge

This repository contains a full-stack Todo application with:

- **Frontend:** React multi-page application using Vite.
- **Backend:** Node.js + Express REST API for todos.
- **Data storage:** File-based JSON persistence in `backend/todos.json`.

## Features

- Todo list view with add, update, and delete actions.
- Single todo detail page using a query parameter `todoId`.
- CRUD API endpoints for todos.
- Documented features and setup instructions in markdown.

## Folder structure

- `backend/` — Express server and todo storage file.
- `frontend/` — React app with multiple HTML pages.

## Run locally

1. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```

2. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```

3. Start the backend server:
   ```bash
   npm run dev
   ```

4. Start the frontend app:
   ```bash
   npm run dev
   ```

5. Open the frontend pages in the browser:
   - `http://localhost:5173/`
   - `http://localhost:5173/todo.html?todoId=1`
