import React, { useState, useEffect } from 'react';
import { todoAPI } from './services/api';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');

  // GET semua todo dari backend saat component mount
  useEffect(() => {
    fetchTodos();
  }, []);

  // Fungsi untuk mengambil semua todos dari backend
  const fetchTodos = async () => {
    try {
      setLoading(true);
      setMessage('Loading todos...');
      setMessageType('info');
      const todosData = await todoAPI.getAllTodos();
      setTodos(todosData);
      setMessage('');
      setMessageType('');
    } catch (error) {
      console.error('Error fetching todos:', error);
      setMessage(' Gagal mengambil data. Pastikan backend jalan di port 5000');
      setMessageType('error');
    } finally {
      setLoading(false);
    }
  };

  // CREATE - Buat todo baru
  const handleCreateTodo = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) {
      setMessage('Todo tidak boleh kosong');
      setMessageType('error');
      return;
    }

    try {
      setMessage('Menambah todo...');
      setMessageType('info');
      const createdTodo = await todoAPI.createTodo(newTodo);
      setTodos([createdTodo, ...todos]);
      setNewTodo('');
      setMessage(' Todo berhasil ditambah!');
      setMessageType('success');
      
      // Hapus message setelah 2 detik
      setTimeout(() => {
        setMessage('');
        setMessageType('');
      }, 2000);
    } catch (error) {
      console.error('Error creating todo:', error);
      setMessage(' Gagal membuat todo baru');
      setMessageType('error');
    }
  };

  // UPDATE - Update status todo
  const handleUpdateTodo = async (id, completed) => {
    try {
      setMessage('Update todo...');
      setMessageType('info');
      const updatedTodo = await todoAPI.updateTodo(id, completed);
      setTodos(todos.map(todo => 
        todo._id === id ? updatedTodo : todo
      ));
      setMessage(`Todo ${completed ? 'selesai' : 'dibatalkan'}!`);
      setMessageType('success');
      setTimeout(() => {
        setMessage('');
        setMessageType('');
      }, 2000);
    } catch (error) {
      console.error('Error updating todo:', error);
      setMessage(' Gagal update todo');
      setMessageType('error');
    }
  };

  // DELETE - Hapus todo
  const handleDeleteTodo = async (id) => {
    try {
      setMessage('Menghapus todo...');
      setMessageType('info');
      await todoAPI.deleteTodo(id);
      setTodos(todos.filter(todo => todo._id !== id));
      setMessage('Todo berhasil dihapus!');
      setMessageType('success');
      setTimeout(() => {
        setMessage('');
        setMessageType('');
      }, 2000);
    } catch (error) {
      console.error('Error deleting todo:', error);
      setMessage('Gagal menghapus todo');
      setMessageType('error');
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="app-title">Todo List App</h1>
      </header>
      
      {/* Status Message */}
      {message && (
        <div className={`message ${messageType}`}>
          {message}
        </div>
      )}

      {/* Form tambah todo */}
      <form onSubmit={handleCreateTodo} className="todo-form">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Apa yang ingin dilakukan?"
          className="todo-input"
        />
        <button 
          type="submit"
          disabled={loading}
          className="add-button"
        >
          {loading ? 'Loading...' : 'Tambah Todo'}
        </button>
      </form>

      {/* Loading indicator */}
      {loading && (
        <div className="loading-container">
          <p className="loading-text"> Memuat data dari database...</p>
        </div>
      )}

      {/* List todos */}
      <div className="todo-list">
        {todos.length === 0 && !loading ? (
          <div className="empty-state">
            <h3>Belum ada todo</h3>
            <p>Tambahkan todo pertama Anda!</p>
          </div>
        ) : (
          todos.map(todo => (
            <div 
              key={todo._id} 
              className={`todo-item ${todo.completed ? 'completed' : ''}`}
            >
              <div className="todo-content">
                <h3 className="todo-title">
                  {todo.title}
                </h3>
                <div className="todo-meta">
                  Dibuat: {new Date(todo.createdAt).toLocaleString('id-ID')}
                  {todo.completed && <span className="todo-completed"> • Selesai</span>}
                </div>
              </div>
              
              <div className="todo-actions">
                <button 
                  onClick={() => handleUpdateTodo(todo._id, !todo.completed)}
                  disabled={loading}
                  className={`action-button ${todo.completed ? 'undo-button' : 'complete-button'}`}
                >
                  {todo.completed ? '↶ Undo' : '✓ Done'}
                </button>
                
                <button 
                  onClick={() => handleDeleteTodo(todo._id)}
                  disabled={loading}
                  className="action-button delete-button"
                >
                  🗑 Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Info Footer */}
      <div className="app-footer">
        <div className="footer-title"> Full Stack App Berhasil!</div>
        <div className="footer-subtitle">Frontend: React | Backend: Node.js | Database: MongoDB Atlas</div>
        <div className="footer-stats">
          Total Todo: {todos.length} | Selesai: {todos.filter(t => t.completed).length}
        </div>
      </div>
    </div>
  );
}

export default App;