import express from "express";
import Database from "better-sqlite3";

export function createApp(file) {

  const app = express();

  app.use(express.json());

  const db = new Database(file);

 
  db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (

      id INTEGER PRIMARY KEY AUTOINCREMENT,

      title TEXT NOT NULL
        CHECK(length(trim(title)) > 0),

      status TEXT NOT NULL DEFAULT 'To do'
        CHECK(status IN ('To do', 'In progress', 'Done')),

      created_at TEXT NOT NULL

    )
  `);


  const count = db.prepare(
    "SELECT COUNT(*) AS count FROM tasks"
  ).get().count;

  if (count === 0) {

    const insert = db.prepare(`
      INSERT INTO tasks (title, status, created_at)
      VALUES (?, ?, ?)
    `);

    const samples = [
      ["Draft landing page", "To do"],
      ["Review copy", "In progress"],
      ["Draft landing page", "To do"]
    ];

    for (const [title, status] of samples) {
      insert.run(title, status, new Date().toISOString());
    }
  }

 
  app.get("/tasks", (req, res) => {

    const tasks = db.prepare(
      "SELECT * FROM tasks ORDER BY id"
    ).all();

    res.status(200).json(tasks);

  });

  
  app.post("/tasks", (req, res) => {

    const title = req.body?.title;

    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        error: "Title is required"
      });
    }

    const result = db.prepare(`
      INSERT INTO tasks (title, status, created_at)
      VALUES (?, ?, ?)
    `).run(
      title.trim(),
      "To do",
      new Date().toISOString()
    );

    const task = db.prepare(
      "SELECT * FROM tasks WHERE id = ?"
    ).get(result.lastInsertRowid);

    res.status(201).json(task);

  });

  
  app.patch("/tasks/:id", (req, res) => {

    const id = Number(req.params.id);

    const status = req.body?.status;

    const allowed = [
      "To do",
      "In progress",
      "Done"
    ];

    if (!Number.isSafeInteger(id) || id <= 0) {
      return res.status(400).json({
        error: "Invalid ID"
      });
    }

    if (!allowed.includes(status)) {
      return res.status(400).json({
        error: "Invalid status"
      });
    }

    const result = db.prepare(`
      UPDATE tasks
      SET status = ?
      WHERE id = ?
    `).run(status, id);

    if (result.changes === 0) {
      return res.status(404).json({
        error: "Task not found"
      });
    }

    const updated = db.prepare(
      "SELECT * FROM tasks WHERE id = ?"
    ).get(id);

    res.status(200).json(updated);

  });

  // DELETE task - independent challenge
  app.delete("/tasks/:id", (req, res) => {

    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
      return res.status(400).json({
        error: "Invalid ID"
      });
    }

    const result = db.prepare(
      "DELETE FROM tasks WHERE id = ?"
    ).run(id);

    if (result.changes === 0) {
      return res.status(404).json({
        error: "Task not found"
      });
    }

    res.status(204).end();

  });

  app.locals.db = db;

  return app;
}