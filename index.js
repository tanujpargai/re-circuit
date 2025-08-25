// 1. Import required packages
const express = require('express');
const { Pool } = require('pg');

// 2. Setup the Express app
const app = express();
const port = 3000;
app.use(express.json()); // Middleware to parse JSON request bodies

// 3. Setup the PostgreSQL connection
// The connection string is hardcoded here for testing.
// This is NOT a secure practice for a real application.
const pool = new Pool({
  connectionString: "postgresql://postgres:Xe8ebzyywyBMN3uc@db.kdhjkoccxrsnvtjpiwnt.supabase.co:5432/postgres",
});

// 4. Define the API endpoint to CREATE a request (POST)
app.post('/requests', async (req, res) => {
  const { name, address, waste_type } = req.body;

  // Basic validation
  if (!name || !address || !waste_type) {
    return res.status(400).json({ error: 'Name, address, and waste_type are required.' });
  }

  try {
    const query = 'INSERT INTO requests (name, address, waste_type) VALUES ($1, $2, $3) RETURNING *';
    const values = [name, address, waste_type];
    
    const result = await pool.query(query, values);
    
    console.log('Data saved successfully:', result.rows[0]);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error executing query', err.stack);
    res.status(500).json({ error: 'An internal server error occurred.' });
  }
});

// 5. Define the API endpoint to GET all requests
app.get('/requests', async (req, res) => {
  try {
    // SQL query to select all rows from the 'requests' table
    const query = 'SELECT * FROM requests';
    
    // Execute the query
    const result = await pool.query(query);
    
    // Send a success response with all the rows
    console.log('Fetched all requests successfully.');
    res.status(200).json(result.rows);
  } catch (err) {
    console.error('Error executing query', err.stack);
    res.status(500).json({ error: 'An internal server error occurred.' });
  }
});

// 6. Start the server
app.listen(port, () => {
  console.log(`✅ Server is running on http://localhost:${port}`);
});
