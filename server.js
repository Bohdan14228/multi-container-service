// server.js
const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = 3000;
app.use(express.json());

// ----------------------------------------------------
// 1. ПОДКЛЮЧЕНИЕ К MongoDB
// ----------------------------------------------------
// Используем имя сервиса 'mongodb' как хост, 
// как оно будет определено в docker-compose.yml
const mongoUri = 'mongodb://mongodb:27017/todoDB'; 

mongoose.connect(mongoUri)
    .then(() => console.log('MongoDB connected successfully'))
    .catch(err => console.error('MongoDB connection error:', err));

// ----------------------------------------------------
// 2. СХЕМА И МОДЕЛЬ Mongoose
// ----------------------------------------------------
const TodoSchema = new mongoose.Schema({
    title: { type: String, required: true },
    completed: { type: Boolean, default: false }
});

const Todo = mongoose.model('Todo', TodoSchema);

// ----------------------------------------------------
// 3. МАРШРУТЫ API (Endpoints)
// ----------------------------------------------------

// GET /todos - Получить все задачи
app.get('/todos', async (req, res) => {
    try {
        const todos = await Todo.find();
        res.status(200).json(todos);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// POST /todos - Создать новую задачу
app.post('/todos', async (req, res) => {
    try {
        const newTodo = new Todo(req.body);
        const savedTodo = await newTodo.save();
        res.status(201).json(savedTodo);
    } catch (err) {
        res.status(400).send(err.message);
    }
});

// GET /todos/:id - Получить задачу по ID
app.get('/todos/:id', async (req, res) => {
    try {
        const todo = await Todo.findById(req.params.id);
        if (!todo) return res.status(404).send('Todo not found');
        res.status(200).json(todo);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

// PUT /todos/:id - Обновить задачу по ID
app.put('/todos/:id', async (req, res) => {
    try {
        const updatedTodo = await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedTodo) return res.status(404).send('Todo not found');
        res.status(200).json(updatedTodo);
    } catch (err) {
        res.status(400).send(err.message);
    }
});

// DELETE /todos/:id - Удалить задачу по ID
app.delete('/todos/:id', async (req, res) => {
    try {
        const deletedTodo = await Todo.findByIdAndDelete(req.params.id);
        if (!deletedTodo) return res.status(404).send('Todo not found');
        res.status(204).send(); // 204 No Content
    } catch (err) {
        res.status(500).send(err.message);
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
