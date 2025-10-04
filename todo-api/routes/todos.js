const express = require('express');
const router = express.Router();
const { config, sql } = require('../config/database');

// Get all todos
router.get('/', async (req, res) => {
    try {
        const pool = await sql.connect(config);
        const result = await pool.request().query('SELECT * FROM Todos');
        res.json(result.recordset);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
});

// Add todo
router.post('/', async (req, res) => {
    try {
        const { Title } = req.body;
        if (!Title) return res.status(400).send("Title is required");

        const pool = await sql.connect(config);
        await pool.request().input('title', sql.NVarChar, Title)
            .query('INSERT INTO Todos (Title) VALUES (@title)');

        res.status(201).send("Todo added");
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error")
    }
});

// Update todo
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        // Accept both camelCase and PascalCase from client
        const isDone = req.body.IsDone !== undefined ? req.body.IsDone : req.body.IsDone;

        if (isDone === undefined) {
            return res.status(400).send("isDone is required");
        }

        const pool = await sql.connect(config);
        let query = 'UPDATE todos SET ';
        const updates = [];
        if (isDone !== undefined) updates.push('isDone = @isDone');
        query += updates.join(', ') + ' WHERE Id = @id';

        const request = pool.request().input('id', sql.Int, id);
        if (isDone !== undefined) request.input('isDone', sql.Bit, isDone);

        await request.query(query);

        res.send(`Todo ${id} updated`);
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
});

// Delete todo
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const pool = await sql.connect(config);
        await pool.request().input('id', sql.Int, id)
            .query('DELETE FROM todos WHERE Id = @id');

        res.send(`Todo ${id} deleted`);
    } catch (err) {
        console.error(err);
        res.status(500).send("Server Error");
    }
});

module.exports = router;