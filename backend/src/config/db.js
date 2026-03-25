const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');
const env = require('./env');

let db;

const initDb = async () => {
  try {
    db = await open({
      filename: env.dbPath,
      driver: sqlite3.Database
    });

    // Create the users table if it doesn't exist
    await db.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log('Connected to SQLite database and synchronized tables.');
    return db;
  } catch (error) {
    console.error('Error connecting to database:', error);
    process.exit(1);
  }
};

const getDb = () => {
    if (!db) {
        throw new Error('Database not initialized!');
    }
    return db;
};

module.exports = { initDb, getDb };
