/**
 * Automated Database Setup & Seed Script for NextBlog
 * Usage: node scripts/setup_db.js
 */
const mysql = require('mysql2/promise');
require('dotenv').config();

async function initDB() {
  const host = process.env.DB_HOST || 'localhost';
  const user = process.env.DB_USER || 'root';
  const password = process.env.DB_PASSWORD || 'root';
  const database = process.env.DB_NAME || 'blogdb';
  const port = Number(process.env.DB_PORT) || 3306;

  console.log(`Connecting to MySQL server at ${host}:${port} as ${user}...`);

  try {
    // 1. Connect without database to create if not exists
    const connection = await mysql.createConnection({ host, user, password, port });
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${database}\`;`);
    console.log(`Database '${database}' verified / created successfully.`);
    await connection.end();

    // 2. Connect to the target database
    const dbPool = mysql.createPool({ host, user, password, database, port });

    // 3. Create Users Table
    await dbPool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      );
    `);
    console.log("Verified 'users' table schema.");

    // 4. Create Blogs Table
    await dbPool.query(`
      CREATE TABLE IF NOT EXISTS blogs (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        content TEXT NOT NULL,
        author_id INT NOT NULL,
        fileUrl VARCHAR(500),
        published BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE CASCADE
      );
    `);
    console.log("Verified 'blogs' table schema.");

    console.log("\nDatabase setup complete! NextBlog is ready for production.");
    await dbPool.end();
  } catch (err) {
    console.error("Database initialization note:", err.message);
    console.log("Ensure your MySQL server is running or configure DB_HOST/DB_USER/DB_PASSWORD in .env.");
  }
}

initDB();
