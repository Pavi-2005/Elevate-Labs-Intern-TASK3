# Books API (Express)

Simple in-memory CRUD REST API for managing books.

Requirements
- Node.js (14+ recommended)

Install

```bash
npm install
```

Run

```bash
npm start
# or
node server.js
```

Server will listen on http://localhost:3000

Endpoints

- GET /books
  - Returns array of all books (200)
- POST /books
  - JSON body: `{ "title": "...", "author": "..." }`
  - Returns created book (201)
- PUT /books/:id
  - JSON body: `{ "title": "...", "author": "..." }`
  - Returns updated book (200) or 404 if not found
- DELETE /books/:id
  - Deletes book, returns `{ message: 'Book deleted successfully' }`

Error handling

- Missing title/author => 400 with JSON `{ error: 'Missing required fields: title and author' }`
- Invalid id (non-positive integer) => 400 `{ error: 'Invalid book id' }`
- Not found => 404 `{ error: 'Book not found' }`

Example curl requests

# Get all books
curl -v http://localhost:3000/books

# Create a book
curl -X POST http://localhost:3000/books -H "Content-Type: application/json" -d "{\"title\":\"1984\",\"author\":\"George Orwell\"}"

# Update a book (id 1)
curl -X PUT http://localhost:3000/books/1 -H "Content-Type: application/json" -d "{\"title\":\"Animal Farm\",\"author\":\"George Orwell\"}"

# Delete a book (id 1)
curl -X DELETE http://localhost:3000/books/1

Postman examples

- GET: `GET http://localhost:3000/books`
- POST: `POST http://localhost:3000/books` with raw JSON body:

  {
    "title": "The Hobbit",
    "author": "J.R.R. Tolkien"
  }

- PUT: `PUT http://localhost:3000/books/1` with raw JSON body:

  {
    "title": "The Hobbit: Revised",
    "author": "J.R.R. Tolkien"
  }

- DELETE: `DELETE http://localhost:3000/books/1`

Notes

- Data is stored in memory; restarting the server clears all books.
- Single-file `server.js` for simplicity.
