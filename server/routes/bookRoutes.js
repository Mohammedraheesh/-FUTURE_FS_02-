// server/routes/bookRoutes.js
const express = require('express');
const router = express.Router();
const Book = require('../models/book');

// GET /api/books - Fetch all books
router.get('/', async (req, res) => {
  try {
    const books = await Book.findAll();
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching books', error: error.message });
  }
});

// We will add more routes here later (e.g., get book by ID, create book, etc.)

module.exports = router;