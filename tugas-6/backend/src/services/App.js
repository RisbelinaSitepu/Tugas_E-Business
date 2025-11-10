import React, { useState, useEffect } from 'react';
import { todoAPI } from './services/api';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [loading, setLoading] = useState(false);

  // GET semua todo dari backend
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const todosData = await todoAPI.getAllTodos();
      setTodos(todosData);
    } catch (error) {
      console.error('Error fetching todos:', error);
      alert('Backend belum jalan atau MongoDB belum connect');
    } finally {
      setLoading(false);
    }
  };

  // CREATE todo baru ke backend
  const handleCreateTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;

    try {
      const createdTodo = await todoAPI.createTodo(newTodo);
      setTodos([createdTodo, ...todos]);
      setNewTodo('');
    } catch (error) {
      console.error('Error creating todo:', error);
      alert('Gagal membuat todo baru - cek backend');
    }
  };

  // UPDATE todo di backend
  const handleUpdateTodo = async (id, completed) => {
    try {
      const updatedTodo = await todoAPI.updateTodo(id, completed);
      setTodos(todos.map(todo => 
        todo._id === id ? updatedTodo : todo
      ));
    } catch (error) {
      console.error('Error updating todo:', error);
      alert('Gagal update todo');
    }
  };

  // DELETE todo dari backend
  const handleDeleteTodo = async (id) => {
    try {
      await todoAPI.deleteTodo(id);
      setTodos(todos.filter(todo => todo._id !== id));
    } catch (error) {
      console.error('Error deleting todo:', error);
      alert('Gagal menghapus todo');
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1>📝 Todo List App</h1>
      <p>Status: {loading ? 'Loading...' : 'Ready'}</p>
      
      <form onSubmit={handleCreateTodo} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Apa yang ingin dilakukan?"
          style={{
            padding: '10px',
            width: '70%',
            marginRight: '10px',
            border: '1px solid #ddd',
            borderRadius: '4px'
          }}
        />
        <button 
          type="submit"
          style={{
            padding: '10px 20px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Tambah Todo
        </button>
      </form>

      <div>
        {todos.length === 0 ? (
          <p>Belum ada todo. Tambahkan todo baru!</p>
        ) : (
          todos.map(todo => (
            <div key={todo._id} style={{
              padding: '10px',
              margin: '5px',
              border: '1px solid #ddd',
              borderRadius: '5px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              backgroundColor: todo.completed ? '#f0f0f0' : 'white'
            }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ 
                  textDecoration: todo.completed ? 'line-through' : 'none',
                  margin: 0
                }}>
                  {todo.title}
                </h3>
                <small>ID: {todo._id}</small>
              </div>
              
              <div>
                <button 
                  onClick={() => handleUpdateTodo(todo._id, !todo.completed)}
                  style={{
                    margin: '0 5px',
                    padding: '5px 10px',
                    backgroundColor: todo.completed ? '#ffc107' : '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: '3px',
                    cursor: 'pointer'
                  }}
                >
                  {todo.completed ? 'Undo' : 'Done'}
                </button>
                
                <button 
                  onClick={() => handleDeleteTodo(todo._id)}
                  style={{
                    margin: '0 5px',
                    padding: '5px 10px',
                    backgroundColor: '#dc3545',
                    color: 'white',
                    border: 'none',
                    borderRadius: '3px',
                    cursor: 'pointer'
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;