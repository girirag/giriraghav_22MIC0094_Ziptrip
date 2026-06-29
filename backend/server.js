import express from 'express';
import cors from 'cors';
import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_PATH = path.join(__dirname, 'todos.json');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

async function readTodos() {
  try {
    const content = await fs.readFile(DATA_PATH, 'utf-8');
    return JSON.parse(content);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

async function writeTodos(todos) {
  await fs.writeFile(DATA_PATH, JSON.stringify(todos, null, 2), 'utf-8');
}

app.get('/api/todos', async (req, res) => {
  const todos = await readTodos();
  res.json(todos);
});

app.get('/api/todos/:id', async (req, res) => {
  const todos = await readTodos();
  const todo = todos.find((item) => item.id === Number(req.params.id));
  if (!todo) {
    return res.status(404).json({ error: 'Todo not found' });
  }
  res.json(todo);
});

app.post('/api/todos', async (req, res) => {
  const todos = await readTodos();
  const { title, description, completed = false } = req.body;

  if (!title || typeof title !== 'string') {
    return res.status(400).json({ error: 'Title is required and must be a string' });
  }

  const nextId = todos.length > 0 ? Math.max(...todos.map((item) => item.id)) + 1 : 1;
  const newTodo = {
    id: nextId,
    title,
    description: description || '',
    completed: Boolean(completed),
    createdAt: new Date().toISOString(),
  };

  todos.push(newTodo);
  await writeTodos(todos);
  res.status(201).json(newTodo);
});

app.put('/api/todos/:id', async (req, res) => {
  const todos = await readTodos();
  const id = Number(req.params.id);
  const index = todos.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  const { title, description, completed } = req.body;
  const updatedTodo = {
    ...todos[index],
    title: title !== undefined ? title : todos[index].title,
    description: description !== undefined ? description : todos[index].description,
    completed: completed !== undefined ? Boolean(completed) : todos[index].completed,
    updatedAt: new Date().toISOString(),
  };

  todos[index] = updatedTodo;
  await writeTodos(todos);
  res.json(updatedTodo);
});

app.delete('/api/todos/:id', async (req, res) => {
  const todos = await readTodos();
  const id = Number(req.params.id);
  const filtered = todos.filter((item) => item.id !== id);

  if (filtered.length === todos.length) {
    return res.status(404).json({ error: 'Todo not found' });
  }

  await writeTodos(filtered);
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`Todo backend running at http://localhost:${PORT}`);
});
