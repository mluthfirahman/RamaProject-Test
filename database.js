import dotenv from "dotenv";
import pkg from "pg";
const { Pool } = pkg;

dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

export async function getComments() {
  const res = await pool.query("SELECT * FROM comments ORDER BY created_at DESC");
  return res.rows;
}

export async function addComment({ name, email, comment }) {
  const res = await pool.query(
    "INSERT INTO comments (name, email, comment, created_at) VALUES ($1, $2, $3, NOW()) RETURNING *",
    [name, email, comment]
  );
  return res.rows[0];
}