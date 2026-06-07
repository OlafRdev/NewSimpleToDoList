import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pkg from "pg";

dotenv.config();

const { Pool } = pkg;

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

app.get("/tasks", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM tasks");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Database error");
  }
});

app.post("/tasks", async (req, res) => {
  try {
    const { name, description, color, due_date } = req.body;

    const result = await pool.query(
      `INSERT INTO tasks (name, description, color, due_date)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [name,
        description || null,
        color || "crimson",
        due_date || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Database error");
  }
});

app.listen(8001, () => {
  console.log("Server running on http://localhost:8001");
});