require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { testConnection } = require('./config/database');
const todosRouter = require('./routes/todos');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => res.send('API is running'));
app.use('/api/todos', todosRouter);

// Start server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

// Test database connection
testConnection();
