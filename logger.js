// utils/logger.js
const axios = require('axios');

const logAPI = async (stack, level, pkg, message) => {
  try {
    await axios.post('https://logapi.example.com/log', {  // Replace with actual URL
      stack,
      level,
      package: pkg,
      message
    }, {
      headers: {
        Authorization: 'Bearer YOUR_TOKEN_HERE' // Replace if required
      }
    });
  } catch (error) {
    console.error('Logging failed:', error.message);
  }
};

module.exports = logAPI;
