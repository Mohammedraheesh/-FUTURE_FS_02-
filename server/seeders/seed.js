// server/seeders/seed.js
const sequelize = require('../config/database');
const Book = require('../models/book');

const booksData = [
  {
    title: 'The Midnight Library',
    author: 'Matt Haig',
    price: 15.99,
    description: 'A novel about a library that exists between life and death.',
    image_url: '/images/book1.jpg',
    category: 'Fiction',
    stock: 50,
    rating: 4.5
  },
  {
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    price: 18.50,
    description: 'A lone astronaut must save the earth from disaster.',
    image_url: '/images/book2.jpg',
    category: 'Science Fiction',
    stock: 35,
    rating: 4.8
  },
  {
    title: 'Klara and the Sun',
    author: 'Kazuo Ishiguro',
    price: 14.75,
    description: 'A story about an "Artificial Friend" who waits to be chosen by a child.',
    image_url: '/images/book3.jpg',
    category: 'Science Fiction',
    stock: 40,
    rating: 4.3
  },
  {
    title: 'The Four Winds',
    author: 'Kristin Hannah',
    price: 17.00,
    description: 'An epic novel of love and heroism and hope, set during the Great Depression.',
    image_url: '/images/book4.jpg',
    category: 'Historical Fiction',
    stock: 60,
    rating: 4.6
  }
];

const seedDatabase = async () => {
  try {
    // Sync all models with the database, dropping existing tables
    await sequelize.sync({ force: true });
    console.log('Database synced!');

    // Insert the book data into the Books table
    await Book.bulkCreate(booksData);
    console.log('Books have been seeded!');
  } catch (error) {
    console.error('Error seeding the database:', error);
  } finally {
    // Close the database connection
    await sequelize.close();
  }
};

seedDatabase();