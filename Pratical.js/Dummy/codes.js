// // mkdir book-api
// // cd book-api
// // npm init -y/
// npm install express mysql2 dotenv
// # optional (for developer convenience)
// npm install nodemon --save-dev


// CREATE DATABASE bookdb;
// USE bookdb;

// CREATE TABLE books (
//   id INT AUTO_INCREMENT PRIMARY KEY,
//   title VARCHAR(255) NOT NULL,
//   author VARCHAR(255) NOT NULL,
//   year INT NOT NULL,
//   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//   updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
// );

// .env
// PORT=3000
// DB_HOST=localhost
// DB_USER=root
// DB_PASSWORD=your_mysql_password
// DB_NAME=bookdb
// DB_PORT=3306


// db.js,?
// const mysql = require('mysql2/promise');
// require('dotenv').config();

// const pool = mysql.createPool({
//   host: process.env.DB_HOST || 'localhost',
//   user: process.env.DB_USER || 'root',
//   password: process.env.DB_PASSWORD || '',
//   database: process.env.DB_NAME || 'bookdb',
//   port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,
//   waitForConnections: true,
//   connectionLimit: 10,
//   queueLimit: 0
// });

// module.exports = pool;

// server.js
// require('dotenv').config();
// const express = require('express');
// const pool = require('./db');

// const app = express();
// const PORT = process.env.PORT || 3000;

// // Middleware: parse JSON
// app.use(express.json());

// // Helpers
// function sendError(res, status, message) {
//   return res.status(status).json({ error: message });
// }

// // GET /books
// // Supports optional: ?q=searchTerm (search title or author)
// // and pagination: ?page=1&limit=10
// app.get('/books', async (req, res) => {
//   try {
//     const q = req.query.q ? req.query.q.trim() : null;
//     const page = Math.max(parseInt(req.query.page || '1', 10), 1);
//     const limit = Math.max(parseInt(req.query.limit || '10', 10), 1);
//     const offset = (page - 1) * limit;

//     let countSql = 'SELECT COUNT(*) AS total FROM books';
//     let dataSql = 'SELECT * FROM books';
//     const params = [];

//     if (q) {
//       countSql += ' WHERE title LIKE ? OR author LIKE ?';
//       dataSql += ' WHERE title LIKE ? OR author LIKE ?';
//       const like = `%${q}%`;
//       params.push(like, like, like, like); // will slice appropriately
//       // Note: we push duplicates so we'll slice depending on usage
//     }

//     // Get total
//     let [countRows] = q
//       ? await pool.execute(countSql, [`%${q}%`, `%${q}%`])
//       : await pool.execute(countSql);

//     const total = countRows[0].total || 0;

//     // Add order & limit
//     dataSql += ' ORDER BY id DESC LIMIT ? OFFSET ?';

//     // Build params for data query
//     const dataParams = q ? [`%${q}%`, `%${q}%`, limit, offset] : [limit, offset];

//     const [rows] = await pool.execute(dataSql, dataParams);

//     res.json({
//       page,
//       limit,
//       total,
//       results: rows
//     });
//   } catch (err) {
//     console.error(err);
//     sendError(res, 500, 'Internal server error');
//   }
// });

// // POST /books — create
// app.post('/books', async (req, res) => {
//   try {
//     const { title, author, year } = req.body;

//     // Validation
//     if (!title || !author || year === undefined || year === null) {
//       return sendError(res, 400, 'Missing required fields: title, author, year');
//     }
//     if (typeof title !== 'string' || typeof author !== 'string') {
//       return sendError(res, 400, 'Invalid types for title/author');
//     }
//     const yr = parseInt(year, 10);
//     if (Number.isNaN(yr)) {
//       return sendError(res, 400, 'Year must be an integer');
//     }

//     const [result] = await pool.execute(
//       'INSERT INTO books (title, author, year) VALUES (?, ?, ?)',
//       [title.trim(), author.trim(), yr]
//     );

//     const insertedId = result.insertId;
//     const [rows] = await pool.execute('SELECT * FROM books WHERE id = ?', [insertedId]);

//     res.status(201).json(rows[0]);
//   } catch (err) {
//     console.error(err);
//     sendError(res, 500, 'Internal server error');
//   }
// });

// // PUT /books/:id — update
// app.put('/books/:id', async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { title, author, year } = req.body;

//     // Check existence
//     const [existing] = await pool.execute('SELECT * FROM books WHERE id = ?', [id]);
//     if (existing.length === 0) {
//       return sendError(res, 404, 'Book not found');
//     }

//     // If nothing provided to update, return 400
//     if (title === undefined && author === undefined && year === undefined) {
//       return sendError(res, 400, 'Provide at least one field to update: title, author, year');
//     }

//     const fields = [];
//     const params = [];

//     if (title !== undefined) {
//       if (typeof title !== 'string' || !title.trim()) {
//         return sendError(res, 400, 'Invalid title');
//       }
//       fields.push('title = ?');
//       params.push(title.trim());
//     }
//     if (author !== undefined) {
//       if (typeof author !== 'string' || !author.trim()) {
//         return sendError(res, 400, 'Invalid author');
//       }
//       fields.push('author = ?');
//       params.push(author.trim());
//     }
//     if (year !== undefined) {
//       const yr = parseInt(year, 10);
//       if (Number.isNaN(yr)) return sendError(res, 400, 'Year must be an integer');
//       fields.push('year = ?');
//       params.push(yr);
//     }

//     params.push(id); // for WHERE
//     const sql = `UPDATE books SET ${fields.join(', ')} WHERE id = ?`;
//     await pool.execute(sql, params);

//     const [rows] = await pool.execute('SELECT * FROM books WHERE id = ?', [id]);
//     res.json(rows[0]);
//   } catch (err) {
//     console.error(err);
//     sendError(res, 500, 'Internal server error');
//   }
// });

// // DELETE /books/:id
// app.delete('/books/:id', async (req, res) => {
//   try {
//     const { id } = req.params;
//     const [existing] = await pool.execute('SELECT * FROM books WHERE id = ?', [id]);
//     if (existing.length === 0) {
//       return sendError(res, 404, 'Book not found');
//     }

//     await pool.execute('DELETE FROM books WHERE id = ?', [id]);
//     res.json({ message: 'Book deleted successfully' });
//   } catch (err) {
//     console.error(err);
//     sendError(res, 500, 'Internal server error');
//   }
// });

// // 404 fallback
// app.use((req, res) => {
//   res.status(404).json({ error: 'Not found' });
// });

// // Start server
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });

// Run the server
// # ensure .env is configured
// npm run dev   # for development (auto reload)
// # or
// npm start

// Test with Postman / curl (examples)

// Base URL: http://localhost:3000

// Create a book — POST /books

// Postman: POST JSON body

// {
//   "title": "The Hobbit",
//   "author": "J.R.R. Tolkien",
//   "year": 1937
// }