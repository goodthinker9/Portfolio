const mysql = require('mysql2/promise')
require('dotenv').config()

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'portfolio_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
})

async function initDB() {
  try {
    const conn = await pool.getConnection()
    await conn.query(`
      CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'portfolio_db'}\`
    `)
    await conn.query(`USE \`${process.env.DB_NAME || 'portfolio_db'}\``)
    await conn.query(`
      CREATE TABLE IF NOT EXISTS messages (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        subject VARCHAR(500),
        message TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `)
    conn.release()
    console.log('✅ Database connected and table ready.')
  } catch (err) {
    console.error('❌ Database initialization error:', err.message)
  }
}

module.exports = { pool, initDB }
