import { useEffect, useState } from 'react';
import { createTodo, deleteTodo, fetchTodos, updateTodo } from './api.js';

function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [newTodoId, setNewTodoId] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const result = await fetchTodos();
        setTodos(result);
      } catch (error) {
        setStatusMessage(error.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  async function handleAdd(event) {
    event.preventDefault();
    if (!title.trim()) {
      setStatusMessage('Please enter a title.');
      return;
    }

    try {
      const newTodo = await createTodo({ title: title.trim(), description: description.trim() });
      setTodos((current) => [...current, newTodo]);
      setNewTodoId(newTodo.id);
      setTimeout(() => setNewTodoId(null), 1800);
      setTitle('');
      setDescription('');
      setStatusMessage('Todo created successfully.');
    } catch (error) {
      setStatusMessage(error.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this todo?')) return;
    try {
      await deleteTodo(id);
      setTodos((current) => current.filter((todo) => todo.id !== id));
      setStatusMessage('Todo deleted.');
    } catch (error) {
      setStatusMessage(error.message);
    }
  }

  async function toggleCompleted(todo) {
    try {
      const updated = await updateTodo(todo.id, { completed: !todo.completed });
      setTodos((current) => current.map((item) => (item.id === updated.id ? updated : item)));
    } catch (error) {
      setStatusMessage(error.message);
    }
  }

  return (
    <div className="page-container">
      <header>
        <h1>Todo List</h1>
        <p>Multi-page React app with a separate detail page using a query parameter.</p>
      </header>

      <section className="todo-form-card">
        <h2>Add a New Todo</h2>
        <form onSubmit={handleAdd}>
          <label>
            Title
            <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="Write a todo title" />
          </label>
          <label>
            Description
            <textarea value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Optional description" />
          </label>
          <button type="submit">Add Todo</button>
        </form>
      </section>

      {statusMessage && <div className="status-message">{statusMessage}</div>}

      <section className="todo-list-card">
        <h2>Current Todos</h2>
        {loading ? (
          <p>Loading todos...</p>
        ) : todos.length === 0 ? (
          <p>No todos yet. Add one above.</p>
        ) : (
          <ul className="todo-list">
            {todos.map((todo) => {
              const listItemClass = [
                todo.completed ? 'todo-completed' : '',
                todo.id === newTodoId ? 'todo-new' : '',
              ]
                .filter(Boolean)
                .join(' ');

              return (
                <li key={todo.id} className={listItemClass}>
                  <div className="todo-main">
                    <div>
                      <strong>{todo.title}</strong>
                      <p>{todo.description || 'No description'}</p>
                    </div>
                    <div className="todo-actions">
                      <label>
                        Completed
                        <input type="checkbox" checked={todo.completed} onChange={() => toggleCompleted(todo)} />
                      </label>
                      <a className="details-link" href={`/todo.html?todoId=${todo.id}`}>
                        View detail
                      </a>
                      <button type="button" className="danger" onClick={() => handleDelete(todo.id)}>
                        Delete
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}

export default App;
