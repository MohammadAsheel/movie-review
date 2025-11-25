const express = require('express');
const path = require('path');
const fs = require('fs');
const router = express.Router();

const dataFilePath = path.join(__dirname, '..', 'data', 'books.json');
// Helper function to read books data
function readBooksData() {
    const jsonData = fs.readFileSync(dataFilePath);
    return JSON.parse(jsonData);
}
// Helper function to write books data
function writeBooksData(data) {
    fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2));
}
// Get all books
router.get('/', (req, res) => {
    const books = readBooksData();
    res.json(books);
});
// Add a new book
router.post('/', (req, res) => {
    const books = readBooksData();
    const newBook = req.body;
    books.push(newBook);
    writeBooksData(books);
    res.status(201).json(newBook);
});
// Get a book by ID
router.get('/:id', (req, res) => {
    const books = readBooksData();
    const book = books.find(b => b.id === parseInt(req.params.id));
    if (book) {
        res.json(book);
    } else {
        res.status(404).json({ message: 'Book not found' });
    }
});

// Update a book by ID
router.put('/:id', (req, res) => {
    const books = readBooksData();
    const bookIndex = books.findIndex(b => b.id === parseInt(req.params.id));
    if (bookIndex !== -1) {
        books[bookIndex] = { ...books[bookIndex], ...req.body };
        writeBooksData(books);
        res.json(books[bookIndex]);
    } else {
        res.status(404).json({ message: 'Book not found' });
    }
});
// Delete a book by ID
router.delete('/:id', (req, res) => {
    const books = readBooksData();
    const bookIndex = books.findIndex(b => b.id === parseInt(req.params.id));
    if (bookIndex !== -1) {
        const deletedBook = books.splice(bookIndex, 1);
        writeBooksData(books);
        res.json(deletedBook[0]);
    } else {
        res.status(404).json({ message: 'Book not found' });
    }
});

// Export the router
module.exports = router;
