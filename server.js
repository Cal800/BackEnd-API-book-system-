const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const app = express();
const PORT = 3000;

app.use(express.json());

const db = new sqlite3.Database('./database.db');

db.serialize(() => {

    db.run(`CREATE TABLE IF NOT EXISTS books (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        author TEXT NOT NULL,
        year INTEGER,
        status TEXT NOT NULL CHECK(status IN ('to-read', 'reading', 'completed'))
    )`); 
});

app.get('/books', (req, res) => {
        const { status } = req.query;
        let sql = "SELECT * FROM books";
        let params = [];

        if(status) {
            sql += " WHERE status = ?";
            params.push(status);
        }

         db.all(sql, params, (err, rows) => {
        if(err) return res.status(500).json({error: err.message});
        res.json(rows);
    });

});

app.get('/books/:id', (req,res) => {
    const sql = "SELECT * FROM books WHERE id = ?";

    db.get(sql, [req.params.id], (err, row) => {
       if (err) return res.status(500).json({error: err.message});
       if (!row) return res.status(404).json({error: "Book not found"});
       res.json(row);
    });
});

const allowedStatuses = ['to-read', 'reading', 'completed'];

app.post('/books', (req, res) => {
    const {title, author, year, status } = req.body;

    if (!allowedStatuses.includes(status)) {
    return res.status(400).json({ error: "Invalid status value" });
    }

    if(!title || !author || !status) {
      return res.status(400).json({error: "Title, author, and status are required"});  
    }

    const sql = `INSERT INTO books (title, author, year, status) VALUES (?, ?, ?, ?)`;
    const params = [title, author , year , status];

    db.run(sql, params , function(err) {
        if (err) return res.status(400).json({ error: err.message });
        res.status(201).json({ id: this.lastID});
    });
});

app.put('/books/:id', (req, res) => {
    const { title, year, status } = req.body;
    const sql = `UPDATE books SET title = ?, year = ?, status = ? WHERE id = ?`;
    const params = [title, year, status, req.params.id];

    if (status && !allowedStatuses.includes(status)) {
    return res.status(400).json({ error: "Invalid status value" });
    }

    db.run(sql, params, function(err) {
        if (err) return res.status(400).json({ error: err.message });
        if (this.changes === 0) return res.status(404).json({ error: "Book not found" });
        res.json({ message: "Book updated successfully" });
    });
});

// 4.3 DELETE /books/:id (Delete a book)
app.delete('/books/:id', (req, res) => {
    const sql = `DELETE FROM books WHERE id = ?`;

    db.run(sql, [req.params.id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        if (this.changes === 0) return res.status(404).json({ error: "Book not found" });
        res.json({ message: "Book deleted successfully" });
    });
});







app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

