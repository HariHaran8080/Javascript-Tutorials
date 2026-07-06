// 1 — Preflight (what you need)

// Node.js + npm installed.

// MongoDB: either local (mongod) or MongoDB Atlas (cloud).

// Postman or curl for testing.

// Terminal / IDE.

// 2 — Create project folder (if you haven’t already)
// mkdir book-api-mongo
// cd book-api-mongo
// npm init -y

// 3 — Install dependencies
// npm install express mongoose dotenv
// npm install nodemon --save-dev


// express — web framework

// mongoose — MongoDB ODM

// dotenv — environment variables

// nodemon — dev auto-reload

// 4 — MongoDB setup
// Option A — Local MongoDB

// Install MongoDB Community Server:

// macOS: brew tap mongodb/brew && brew install mongodb-community

// Ubuntu/Debian: follow distro instructions (apt repository) or install package mongodb-org

// Windows: download installer from MongoDB site

// Start the daemon:

// macOS / Linux: brew services start mongodb-community or sudo systemctl start mongod

// or run directly: mongod --dbpath /path/to/data --bind_ip 127.0.0.1

// Default connection string: mongodb://localhost:27017/bookdb

// Option B — MongoDB Atlas (cloud)

// Create a free cluster at MongoDB Atlas, add IP whitelist (or 0.0.0.0/0 for testing), and create a database user.

// Copy the connection string template, e.g.:

// mongodb+srv://<user>:<password>@cluster0.abcd.mongodb.net/bookdb?retryWrites=true&w=majority


// Replace <user>, <password>, and cluster0... appropriately.

// 5 — Create .env

// Create .env in project root:

// PORT=3000
// MONGO_URI=mongodb://localhost:27017/bookdb
// # or for Atlas:
// # MONGO_URI=mongodb+srv://user:pass@cluster0.abcd.mongodb.net/bookdb?retryWrites=true&w=majority


// Do not commit .env.

// 6 — Create models/Book.js

// models/Book.js

// const mongoose = require('mongoose');

// const bookSchema = new mongoose.Schema({
//   title: { type: String, required: true, trim: true },
//   author: { type: String, required: true, trim: true },
//   year: { type: Number, required: true },
// }, {
//   timestamps: true
// });

// module.exports = mongoose.model('Book', bookSchema);

// 7 — Create server.js (full API using Mongoose)

// server.js

// require('dotenv').config();
// const express = require('express');
// const mongoose = require('mongoose');
// const Book = require('./models/Book');

// const app = express();
// const PORT = process.env.PORT || 3000;

// // Middleware: parse JSON
// app.use(express.json());

// // Connect to MongoDB
// const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/bookdb';
// mongoose.connect(mongoUri, {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// })
// .then(() => console.log('Connected to MongoDB'))
// .catch(err => {
//   console.error('MongoDB connection error:', err);
//   process.exit(1);
// });

// // Helper for errors
// function sendError(res, status, message) {
//   return res.status(status).json({ error: message });
// }

// // GET /books
// // Supports search q (title or author) and pagination: ?page=1&limit=10
// app.get('/books', async (req, res) => {
//   try {
//     const q = req.query.q ? req.query.q.trim() : null;
//     const page = Math.max(parseInt(req.query.page || '1', 10), 1);
//     const limit = Math.max(parseInt(req.query.limit || '10', 10), 1);
//     const skip = (page - 1) * limit;

//     const filter = {};
//     if (q) {
//       // case-insensitive partial match on title or author
//       filter.$or = [
//         { title: { $regex: q, $options: 'i' } },
//         { author: { $regex: q, $options: 'i' } }
//       ];
//     }

//     const [total, results] = await Promise.all([
//       Book.countDocuments(filter),
//       Book.find(filter).sort({ _id: -1 }).skip(skip).limit(limit)
//     ]);

//     res.json({ page, limit, total, results });
//   } catch (err) {
//     console.error(err);
//     sendError(res, 500, 'Internal server error');
//   }
// });

// // POST /books — create
// app.post('/books', async (req, res) => {
//   try {
//     const { title, author, year } = req.body;

//     // Basic validation
//     if (!title || !author || year === undefined || year === null) {
//       return sendError(res, 400, 'Missing required fields: title, author, year');
//     }
//     if (typeof title !== 'string' || typeof author !== 'string') {
//       return sendError(res, 400, 'Title and author must be strings');
//     }
//     const yr = parseInt(year, 10);
//     if (Number.isNaN(yr)) return sendError(res, 400, 'Year must be an integer');

//     const book = new Book({ title: title.trim(), author: author.trim(), year: yr });
//     await book.save();
//     res.status(201).json(book);
//   } catch (err) {
//     console.error(err);
//     // Mongoose validation fallback
//     if (err.name === 'ValidationError') {
//       return sendError(res, 400, err.message);
//     }
//     sendError(res, 500, 'Internal server error');
//   }
// });

// // PUT /books/:id — update (partial allowed)
// app.put('/books/:id', async (req, res) => {
//   try {
//     const { id } = req.params;
//     const updates = {};
//     const { title, author, year } = req.body;

//     if (title !== undefined) {
//       if (typeof title !== 'string' || !title.trim()) return sendError(res, 400, 'Invalid title');
//       updates.title = title.trim();
//     }
//     if (author !== undefined) {
//       if (typeof author !== 'string' || !author.trim()) return sendError(res, 400, 'Invalid author');
//       updates.author = author.trim();
//     }
//     if (year !== undefined) {
//       const yr = parseInt(year, 10);
//       if (Number.isNaN(yr)) return sendError(res, 400, 'Year must be an integer');
//       updates.year = yr;
//     }

//     if (Object.keys(updates).length === 0) {
//       return sendError(res, 400, 'Provide at least one field to update: title, author, year');
//     }

//     const updated = await Book.findByIdAndUpdate(id, updates, { new: true });
//     if (!updated) return sendError(res, 404, 'Book not found');

//     res.json(updated);
//   } catch (err) {
//     console.error(err);
//     // invalid ObjectId handling
//     if (err.kind === 'ObjectId' || err.name === 'CastError') {
//       return sendError(res, 404, 'Book not found');
//     }
//     sendError(res, 500, 'Internal server error');
//   }
// });

// // DELETE /books/:id
// app.delete('/books/:id', async (req, res) => {
//   try {
//     const { id } = req.params;
//     const deleted = await Book.findByIdAndDelete(id);
//     if (!deleted) return sendError(res, 404, 'Book not found');
//     res.json({ message: 'Book deleted successfully' });
//   } catch (err) {
//     console.error(err);
//     if (err.kind === 'ObjectId' || err.name === 'CastError') {
//       return sendError(res, 404, 'Book not found');
//     }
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

// 8 — Add npm scripts

// In package.json add:

// "scripts": {
//   "start": "node server.js",
//   "dev": "nodemon server.js"
// }

// 9 — Start the server
// # Ensure .env is set
// npm run dev
// # or
// npm start


// You should see Connected to MongoDB and Server running on port 3000.

// 10 — Test endpoints (Postman / curl examples)

// Base URL: http://localhost:3000

// Create book — POST /books
// curl -X POST http://localhost:3000/books \
//  -H "Content-Type: application/json" \
//  -d '{"title":"The Hobbit","author":"J.R.R. Tolkien","year":1937}'


// Response: 201 with created book JSON (includes _id, createdAt, updatedAt).

// List books — GET /books

// All:

// curl http://localhost:3000/books


// With pagination:

// curl "http://localhost:3000/books?page=2&limit=5"


// Search by title or author:

// curl "http://localhost:3000/books?q=tolkien"


// Response: { page, limit, total, results: [...] }

// Update — PUT /books/:id
// curl -X PUT http://localhost:3000/books/<mongo_id> \
//  -H "Content-Type: application/json" \
//  -d '{"title":"The Hobbit: Revised", "year":1938}'

// Delete — DELETE /books/:id
// curl -X DELETE http://localhost:3000/books/<mongo_id>

// 11 — Validation & Error Handling (what to expect)

// POST missing required fields -> 400 with message.

// PUT non-existing/invalid id -> 404.

// DELETE non-existing/invalid id -> 404.

// Invalid year/type -> 400.

// Internal DB errors -> 500.

// 12 — Extra helpful tips

// Using MongoDB Compass: install MongoDB Compass to visually inspect the bookdb database and books collection.

// Mongoose ObjectId errors: invalid id formats will throw CastError — handled to return 404.

// Seed data: to create seed books quickly, use a small script or Postman bulk imports.

// Security: do not expose MONGO_URI with credentials; use environment variables or secrets management for production.

// Indexes: for large datasets, add text indexes for better search performance:

// // in schema definition (for advanced usage)
// bookSchema.index({ title: 'text', author: 'text' });


// But note text indexes change search behavior (use $text queries).

// 13 — Troubleshooting

// MongoNetworkError → wrong URI, cluster not started, or IP whitelist (for Atlas).

// ECONNREFUSED → local mongod not running or wrong port (default 27017).

// E11000 duplicate key → unlikely here unless you create a unique index.

// Check server logs for stack traces.