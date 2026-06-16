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
    const result = await pool.query(`SELECT id, name, description, color, TO_CHAR(due_date, 'YYYY-MM-DD') as due_date, completed, created_at, updated_at FROM tasks`);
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
        color || "gray",
        due_date || null]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Database error");
  }
});

app.delete("/tasks/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      "DELETE FROM tasks WHERE id = $1 RETURNING *",
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Task not found"
      });
    }
    res.json({
      message: "Task deleted",
      task: result.rows[0]
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Database error");
  }
});

app.put("/tasks/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, color, due_date } = req.body;

    const result = await pool.query(
      `UPDATE tasks
     SET name = $1,
         description = $2,
         color = $3,
         due_date = $4,
       updated_at = NOW()
     WHERE id = $5
     RETURNING *`,
      [name, description || null, color, due_date || null, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Database error");
  }
});

app.patch("/tasks/:id/toggle", async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `UPDATE tasks
      SET completed = NOT completed
      WHERE id = $1
      RETURNING *`,
      [id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Database error");
  }
});

app.listen(8001, () => {
  console.log("Server running on http://localhost:8001");
});