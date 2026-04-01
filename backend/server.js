const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const app = express();
app.use(cors());

const PORT = 5003;
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'task_03_ticket_home_search',
});

app.get('/events', async (req, res) => {
  const [rows] = await pool.query('SELECT id, title, poster, release_date FROM events ORDER BY release_date DESC');
  res.json(rows);
});

app.listen(PORT, () => console.log(`Task 3 API running on ${PORT}`));



