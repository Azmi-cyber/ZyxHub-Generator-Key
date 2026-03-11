// ZyxHub Key System - Verify API Endpoint
// Checks if a key exists and is still valid (not expired)

const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '..', 'data', 'keys.json');

// Read keys from database
function readKeys() {
  if (!fs.existsSync(DB_PATH)) {
    return {};
  }
  try {
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
  } catch {
    return {};
  }
}

module.exports = (req, res) => {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Get key from query parameter
  const key = req.query.key;

  if (!key) {
    return res.status(400).send('INVALID');
  }

  // Read keys from database
  const keys = readKeys();

  // Check if key exists
  if (!keys[key]) {
    return res.status(200).send('INVALID');
  }

  // Check if key is expired
  const expires = keys[key].expires;
  if (Date.now() > expires) {
    return res.status(200).send('EXPIRED');
  }

  // Key is valid
  return res.status(200).send('VALID');
};
