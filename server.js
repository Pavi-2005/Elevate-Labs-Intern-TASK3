const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory storage for books
let books = [];
let nextId = 1;

// Helpers
function findBookIndex(id) {
  return books.findIndex(b => b.id === id);
}

// GET /books - return all books
app.get('/books', (req, res) => {
  res.status(200).json(books);
});

// POST /books - create a new book
app.post('/books', (req, res) => {
  const { title, author } = req.body || {};

  if (!title || !author) {
    return res.status(400).json({ error: 'Missing required fields: title and author' });
  }

  const book = { id: nextId++, title: String(title), author: String(author) };
  books.push(book);
  res.status(201).json(book);
});

// PUT /books/:id - update a book
app.put('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid book id' });
  }

  const { title, author } = req.body || {};
  if (!title || !author) {
    return res.status(400).json({ error: 'Missing required fields: title and author' });
  }

  const idx = findBookIndex(id);
  if (idx === -1) {
    return res.status(404).json({ error: 'Book not found' });
  }

  books[idx].title = String(title);
  books[idx].author = String(author);

  res.json(books[idx]);
});

// DELETE /books/:id - delete a book
app.delete('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid book id' });
  }

  const idx = findBookIndex(id);
  if (idx === -1) {
    return res.status(404).json({ error: 'Book not found' });
  }

  books.splice(idx, 1);
  res.json({ message: 'Book deleted successfully' });
});

// 404 for other routes
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
