const express = require('express');
const app = express();
const logger = require('./logger'); // import logger middleware

app.use(logger); // apply middleware

app.get('/', (req, res) => {
  res.send('Logging Middleware is working!');
});

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
