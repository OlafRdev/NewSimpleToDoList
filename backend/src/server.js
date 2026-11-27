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
    const result = await pool.query(`SELECT id, name, description, color, TO_CHAR(due_date, 'YYYY-MM-DD') as due_date, completed, created_at, updated_at FROM tasks ORDER BY position ASC`);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Database error");
  }
});

app.post("/tasks", async (req, res) => {
  try {
    const { name, description, color, due_date } = req.body;
    const max = await pool.query(`SELECT MAX(position) FROM tasks`);
    const newPosition = (max.rows[0].max ?? 0) + 1;

    const result = await pool.query(
      `INSERT INTO tasks (name, description, color, due_date, position)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [name,
        description || null,
        color || "gray",
        due_date || null,
        newPosition]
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

app.patch("/tasks/reorder", async (req, res) => {
  try {
    const { type } = req.body;
    const result = await pool.query(`SELECT * FROM tasks`);
    let tasks = result.rows;

    if (type === "asc") {
      tasks.sort((a, b) =>
        new Date(a.due_date || 0) - new Date(b.due_date || 0)
      );
    }
    if (type === "desc") {
      tasks.sort((a, b) =>
        new Date(b.due_date || 0) - new Date(a.due_date || 0)
      );
    }

    for (let i = 0; i < tasks.length; i++) {
      await pool.query(
        `UPDATE tasks SET position = $1 WHERE id = $2`,
        [i, tasks[i].id]
      );
    }
    res.json({ message: "Order updated" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Database error");
  }
});

const PORT = Number(process.env.PORT) || 8001;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});