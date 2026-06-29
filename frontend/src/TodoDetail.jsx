import { useEffect, useState } from 'react';
import { fetchTodoById, updateTodo } from './api.js';

function getTodoIdFromQuery() {
  const params = new URLSearchParams(window.location.search);
  return params.get('todoId');
}

function TodoDetail() {
  const [todo, setTodo] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [pulse, setPulse] = useState(false);
  const todoId = getTodoIdFromQuery();

  useEffect(() => {
    if (!todoId) {
      setStatusMessage('No todoId query parameter provided.');
      setLoading(false);
      return;
    }

    async function loadTodo() {
      try {
        const result = await fetchTodoById(todoId);
        setTodo(result);
        setPulse(true);
        setTimeout(() => setPulse(false), 1400);
      } catch (error) {
        setStatusMessage(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadTodo();
  }, [todoId]);

  async function toggleCompletion() {
    if (!todo) return;
    try {
      const updated = await updateTodo(todo.id, { completed: !todo.completed });
      setTodo(updated);
      setPulse(true);
      setTimeout(() => setPulse(false), 1000);
      setStatusMessage(updated.completed ? 'Marked completed.' : 'Marked as incomplete.');
    } catch (error) {
      setStatusMessage(error.message);
    }
  }

  return (
    <div className="page-container">
      <header>
        <h1>Todo Detail</h1>
        <p>Todo detail page loaded from query parameter <code>todoId</code>.</p>
      </header>

      {loading ? (
        <p>Loading todo...</p>
      ) : statusMessage && !todo ? (
        <div className="status-message">{statusMessage}</div>
      ) : (
        todo && (
          <section className={`todo-detail-card ${pulse ? 'card-pulse' : ''}`}>
            <h2>{todo.title}</h2>
            <p>{todo.description || 'No description provided.'}</p>
            <p>
              <strong>Status:</strong> {todo.completed ? 'Completed' : 'Incomplete'}
            </p>
            <p>
              <strong>Created:</strong> {new Date(todo.createdAt).toLocaleString()}
            </p>
            <button onClick={toggleCompletion} className="primary">
              {todo.completed ? 'Mark Incomplete' : 'Mark Completed'}
            </button>
            <div className="detail-footer">
              <a href="/">Back to list</a>
            </div>
          </section>
        )
      )}

      {statusMessage && todo && <div className="status-message">{statusMessage}</div>}
    </div>
  );
}

export default TodoDetail;
