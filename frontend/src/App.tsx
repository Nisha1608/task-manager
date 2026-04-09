import React, { useEffect, useState, useCallback } from "react";
import { Task, FilterType } from "./types/task";
import { fetchTasks, createTask, updateTask, deleteTask } from "./api/tasks";
import TaskForm from "./components/TaskForm";
import TaskItem from "./components/TaskItem";
import FilterBar from "./components/FilterBar";
import "./App.css";

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<FilterType>("all");
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setFetchError("");
    try {
      const data = await fetchTasks();
      setTasks(data);
    } catch {
      setFetchError("Couldn't load tasks. Make sure the backend is running.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const handleAdd = async (title: string) => {
    const newTask = await createTask(title);
    setTasks((prev) => [newTask, ...prev]);
  };

  const handleToggle = async (id: string, completed: boolean) => {
    const updated = await updateTask(id, { completed });
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  };

  const handleDelete = async (id: string) => {
    await deleteTask(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const handleEdit = async (id: string, title: string) => {
    const updated = await updateTask(id, { title });
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  };

  const filtered = tasks.filter((t) => {
    if (filter === "pending") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const counts = {
    all: tasks.length,
    pending: tasks.filter((t) => !t.completed).length,
    completed: tasks.filter((t) => t.completed).length,
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Manager</h1>
        <p className="subtitle">Stay on top of what matters</p>
      </header>

      <main className="app-main">
        <TaskForm onAdd={handleAdd} />

        <FilterBar current={filter} onChange={setFilter} counts={counts} />

        {loading && <p className="state-msg">Loading tasks...</p>}

        {fetchError && (
          <div className="error-banner">
            <span>{fetchError}</span>
            <button onClick={loadTasks}>Retry</button>
          </div>
        )}

        {!loading && !fetchError && filtered.length === 0 && (
          <p className="state-msg empty">
            {filter === "all"
              ? "No tasks yet. Add one above!"
              : `No ${filter} tasks.`}
          </p>
        )}

        <ul className="task-list">
          {filtered.map((task) => (
            <li key={task.id}>
              <TaskItem
                task={task}
                onToggle={handleToggle}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
};

export default App;
