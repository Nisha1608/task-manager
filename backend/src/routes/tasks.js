const express = require("express");
const { v4: uuidv4 } = require("uuid");
const { tasks, saveTasks } = require("../store/tasks");

const router = express.Router();

// GET /tasks — return all tasks
router.get("/", (req, res) => {
  res.status(200).json({ success: true, data: tasks });
});

// POST /tasks — create a new task
router.post("/", (req, res) => {
  const { title } = req.body;

  if (!title || typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ success: false, error: "Title is required and must be a non-empty string." });
  }

  const newTask = {
    id: uuidv4(),
    title: title.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
  };

  tasks.push(newTask);
  saveTasks(tasks);
  res.status(201).json({ success: true, data: newTask });
});

// PATCH /tasks/:id — toggle or update task status
router.patch("/:id", (req, res) => {
  const task = tasks.find((t) => t.id === req.params.id);

  if (!task) {
    return res.status(404).json({ success: false, error: "Task not found." });
  }

  // support updating title too (bonus)
  if (req.body.title !== undefined) {
    if (typeof req.body.title !== "string" || req.body.title.trim() === "") {
      return res.status(400).json({ success: false, error: "Title must be a non-empty string." });
    }
    task.title = req.body.title.trim();
  }

  if (req.body.completed !== undefined) {
    if (typeof req.body.completed !== "boolean") {
      return res.status(400).json({ success: false, error: "completed must be a boolean." });
    }
    task.completed = req.body.completed;
  }

  saveTasks(tasks);
  res.status(200).json({ success: true, data: task });
});

// DELETE /tasks/:id — delete a task
router.delete("/:id", (req, res) => {
  const index = tasks.findIndex((t) => t.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ success: false, error: "Task not found." });
  }

  tasks.splice(index, 1);
  saveTasks(tasks);
  res.status(200).json({ success: true, message: "Task deleted." });
});

module.exports = router;
