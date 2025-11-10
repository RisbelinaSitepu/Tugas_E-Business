const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Koneksi MongoDB - GANTI PASSWORD DAN NAMA DATABASE
mongoose.connect("mongodb+srv://admin:ibel@cluster0.arn43b4.mongodb.net/")
.then(() => console.log(" Connected to MongoDB"))
.catch(err => console.log(" MongoDB connection error:", err.message));

// Schema untuk Todo
const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  completed: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Todo = mongoose.model('Todo', todoSchema);

//  TAMBAHKAN ROUTE INI - Untuk halaman utama backend
app.get('/', (req, res) => {
  res.json({
    message: " Todo Backend API is running!",
    database: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected",
    endpoints: [
      "GET    /api/todos     - Get all todos",
      "POST   /api/todos     - Create new todo", 
      "PUT    /api/todos/:id - Update todo",
      "DELETE /api/todos/:id - Delete todo"
    ],
    timestamp: new Date().toISOString()
  });
});

// ROUTES API

// GET - Ambil semua todo
app.get('/api/todos', async (req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST - Buat todo baru
app.post('/api/todos', async (req, res) => {
  try {
    const { title } = req.body;
    
    if (!title) {
      return res.status(400).json({ error: "Title is required" });
    }

    const newTodo = new Todo({ title });
    const savedTodo = await newTodo.save();
    
    res.status(201).json(savedTodo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// PUT - Update todo
app.put('/api/todos/:id', async (req, res) => {
  try {
    const { completed } = req.body;
    const updatedTodo = await Todo.findByIdAndUpdate(
      req.params.id,
      { completed },
      { new: true }
    );
    res.json(updatedTodo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE - Hapus todo
app.delete('/api/todos/:id', async (req, res) => {
  try {
    await Todo.findByIdAndDelete(req.params.id);
    res.json({ message: "Todo deleted successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Jalankan server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});