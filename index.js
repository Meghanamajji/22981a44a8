const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

app.post('/api/log', (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ success: false, error: 'Message is required' });
  }

  const stmt = db.prepare('INSERT INTO logs (message) VALUES (?)');
  stmt.run(message, function (err) {
    if (err) {
      console.error('DB Error:', err);
      return res.status(500).json({ success: false, error: 'Database error' });
    }

    return res.status(201).json({
      success: true,
      message: 'Log stored successfully',
      id: this.lastID
    });
  });
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
