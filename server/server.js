// Import required modules
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const mysql = require('mysql2');

// Create express app
const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Database connection
const db = mysql.createConnection({
  host: 'paplexpress-dev.ch2i6ocy84hf.ap-south-1.rds.amazonaws.com',
  user: 'admin',           // your MySQL username
  password: 'PaplExpress#2025', // your MySQL password
  database: 'inspection_management'         // your database name
});

// Check DB connection
db.connect(err => {
  if (err) {
    console.error('Database connection failed:', err);
    process.exit(1);
  } else {
    console.log('✅ Connected to MySQL Database!');
  }
});

// Simple test route
app.get('/', (req, res) => {
  res.send('Node.js backend is running...');
});

// Example API route
app.get('/api/employees', (req, res) => {
  db.query('SELECT * FROM employees', (err, results) => {
    if (err) {
      console.error('Error fetching employees:', err);
      return res.status(500).send('Database error');
    }
    res.json(results);
  });
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
