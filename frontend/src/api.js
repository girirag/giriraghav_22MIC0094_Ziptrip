const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';

export async function fetchTodos() {
  const response = await fetch(`${API_BASE}/todos`);
  if (!response.ok) throw new Error('Failed to load todos');
  return response.json();
}

export async function fetchTodoById(id) {
  const response = await fetch(`${API_BASE}/todos/${id}`);
  if (!response.ok) throw new Error('Todo not found');
  return response.json();
}

export async function createTodo(todo) {
  const response = await fetch(`${API_BASE}/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(todo),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Unable to save todo');
  }
  return response.json();
}

export async function updateTodo(id, changes) {
  const response = await fetch(`${API_BASE}/todos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(changes),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Unable to update todo');
  }
  return response.json();
}

export async function deleteTodo(id) {
  const response = await fetch(`${API_BASE}/todos/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Unable to delete todo');
  }
}
