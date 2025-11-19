import pool from './db.js';

export const getParties = async () => {
  const result = await pool.query('SELECT * FROM parties ORDER BY created_at DESC');
  return result.rows;
};

export const getActivePartyCount = async () => {
  const result = await pool.query("SELECT COUNT(*) FROM parties WHERE status = 'active'");
  return parseInt(result.rows[0].count);
};

export const createParty = async (name) => {
  const result = await pool.query(
    'INSERT INTO parties (name) VALUES ($1) RETURNING *',
    [name]
  );
  return result.rows[0];
};

export const finishParty = async (id) => {
  const result = await pool.query(
    "UPDATE parties SET status = 'finished', updated_at = CURRENT_TIMESTAMP WHERE id = $1 RETURNING *",
    [id]
  );
  return result.rows[0];
};

export const deleteParty = async (id) => {
  await pool.query('DELETE FROM parties WHERE id = $1', [id]);
};

export const getMessages = async () => {
  const result = await pool.query(
    'SELECT * FROM messages ORDER BY created_at ASC LIMIT 50'
  );
  return result.rows;
};

export const createMessage = async (username, content) => {
  const result = await pool.query(
    'INSERT INTO messages (username, content) VALUES ($1, $2) RETURNING *',
    [username, content]
  );
  return result.rows[0];
};

export const initDB = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS parties (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        status VARCHAR(50) DEFAULT 'active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS messages (
        id SERIAL PRIMARY KEY,
        username VARCHAR(255) NOT NULL,
        content TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error.message);
  }
};
