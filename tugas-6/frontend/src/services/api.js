import axios from 'axios';

const API_URL = 'http://localhost:5000/api/todos';

export const todoAPI = {
  // GET semua todos
  getAllTodos: async () => {
    const response = await axios.get(API_URL);
    return response.data;
  },

  // POST buat todo baru
  createTodo: async (title) => {
    const response = await axios.post(API_URL, { title });
    return response.data;
  },

  // PUT update todo
  updateTodo: async (id, completed) => {
    const response = await axios.put(`${API_URL}/${id}`, { completed });
    return response.data;
  },

  // DELETE hapus todo
  deleteTodo: async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
  }
};