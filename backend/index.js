const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const port = 5000;

app.use(cors());
app.use(bodyParser.json());

// Dummy data for books
let books = [
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", year: 1925, category: "Fiction" },
    { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960, category: "Fiction" },
    { id: 3, title: "A Brief History of Time", author: "Stephen Hawking", year: 1988, category: "Science" }
];

// Get all books
app.get('/api/books', (req, res) => {
    res.json(books);
});

// Get book by ID
app.get('/api/books/:id', (req, res) => {
    const book = books.find(book => book.id === parseInt(req.params.id));
    if (!book) return res.status(404).json({ message: "Book not found" });
    res.json(book);
});

// Create new book
app.post('/api/books', (req, res) => {
    const newBook = {
        id: books.length + 1,
        title: req.body.title,
        author: req.body.author,
        year: req.body.year,
        category: req.body.category
    };
    books.push(newBook);
    res.status(201).json(newBook);
});

// Update book
app.put('/api/books/:id', (req, res) => {
    const book = books.find(book => book.id === parseInt(req.params.id));
    if (!book) return res.status(404).json({ message: "Book not found" });

    book.title = req.body.title || book.title;
    book.author = req.body.author || book.author;
    book.year = req.body.year || book.year;
    book.category = req.body.category || book.category;

    res.json(book);
});

// Delete book
app.delete('/api/books/:id', (req, res) => {
    const bookIndex = books.findIndex(book => book.id === parseInt(req.params.id));
    if (bookIndex === -1) return res.status(404).json({ message: "Book not found" });

    books.splice(bookIndex, 1);
    res.json({ message: "Book deleted successfully" });
});

app.listen(port, () => {
    console.log(`Book Library API running at http://localhost:${port}`);
});