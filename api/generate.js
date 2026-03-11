// ZyxHub Key System - Generate API Endpoint
// Generates a random key with format: ZYXHUB-XXXXX (5 random numbers)
// Key expires after 14 hours

const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '..', 'data', 'keys.json');

// Ensure data directory exists
function ensureDataDir() {
  const dataDir = path.dirname(DB_PATH);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

// Read keys from database
function readKeys() {
  ensureDataDir();
  if (!fs.existsSync(DB_PATH)) {
    return {};
  }
  try {
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
  } catch {
    return {};
  }
}

// Write keys to database
function writeKeys(keys) {
  ensureDataDir();
  fs.writeFileSync(DB_PATH, JSON.stringify(keys, null, 2));
}

// Generate random 5-digit number
function generateKeyNumber() {
  return Math.floor(10000 + Math.random() * 90000).toString();
}

module.exports = (req, res) => {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Generate unique key
  let key;
  let keys = readKeys();
  
  do {
    key = `ZYXHUB-${generateKeyNumber()}`;
  } while (keys[key]);

  // Calculate expiration time (14 hours from now)
  const expirationTime = Date.now() + (14 * 60 * 60 * 1000);

  // Save key to database
  keys[key] = {
    created: Date.now(),
    expires: expirationTime
  };
  writeKeys(keys);

  // Return success response
  res.status(200).json({
    success: true,
    key: key,
    expires: new Date(expirationTime).toISOString()
  });
};
