// server/config/database.js - CORRECTED
const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,     // Correctly uses the key 'DB_NAME'
  process.env.DB_USER,     // Correctly uses the key 'DB_USER'
  process.env.DB_PASSWORD, // Correctly uses the key 'DB_PASSWORD'
  {
    host: process.env.DB_HOST, // Correctly uses the key 'DB_HOST'
    dialect: 'mysql'
  }
);

module.exports = sequelize;