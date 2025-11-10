import React from 'react';

const Todo = ({ todo, onUpdate, onDelete }) => {
  return (
    <div style={{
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
        <small>{new Date(todo.createdAt).toLocaleString()}</small>
      </div>
      
      <div>
        <button 
          onClick={() => onUpdate(todo._id, !todo.completed)}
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
          onClick={() => onDelete(todo._id)}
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
  );
};

export default Todo;