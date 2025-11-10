import axios from 'axios';

const API_URL = 'http://localhost:5000/api/todos';

export const todoAPI = {
  getAllTodos: async () => {
    const response = await axios.get(API_URL);
    return response.data;
  },

  createTodo: async (title) => {
    const response = await axios.post(API_URL, { title });
    return response.data;
  },

  updateTodo: async (id, completed) => {
    const response = await axios.put(`${API_URL}/${id}`, { completed });
    return response.data;
  },

  deleteTodo: async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
  }
};