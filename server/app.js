const express = require('express');
const morgan = require('morgan');

const app = express();

// add your code here

// Important: This middleware allows Express to read JSON data sent in a POST body
app.use(express.json());

app.use(logger);
function logger(req, res, next) {
    console.log(req.originalUrl)
    next()
} 
// Mock Data
const todoList = [{
                todoItemId: 0,
                name: 'an item',
                priority: 3,
                completed: false
                },
                {
                todoItemId: 1,
                name: 'another item',
                priority: 2,
                completed: false
                },
                {
                todoItemId: 2,
                name: 'a done item',
                priority: 1,
                completed: true
                }];

// --- ROUTES ---
// 1. Generic Status Message
// GET http://localhost:8484/
app.get('/', (req, res) => {
    res.status(200).json({status: 'ok'});
})

// 2. Read All Todo Items
// GET http://localhost:8484/api/TodoItems
app.get('/api/TodoItems', (req, res) => {
    res.status(200).json(todoList);
})

// 3. Read Single Todo Item
// GET http://localhost:8484/api/TodoItems/:number
app.get('/api/TodoItems/:number', (req, res) => {
    res.status(200).json(todoList[req.params.number]);
})

// 4. Create a Todo Item
// POST http://localhost:8484/api/TodoItems
app.post('/api/TodoItems', (req, res) => {
    const newItem = req.body;

    todoList.push(newItem);
    res.status(201).json(newItem);
})

// 5. Delete Single Todo Item
// DELETE http://localhost:8484/api/TodoItems/:number
app.delete('/api/TodoItems/:number', (req, res) => {
    const deletedItem = todoList.splice(req.params.number, 1)[0];
    res.status(200).json(deletedItem);
})

module.exports = app;
