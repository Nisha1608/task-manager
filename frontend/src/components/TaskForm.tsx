import React, { useState } from "react";

interface Props {
  onAdd: (title: string) => Promise<void>;
}

const TaskForm: React.FC<Props> = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setError("Task title can't be empty.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      await onAdd(trimmed);
      setTitle("");
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <input
        type="text"
        placeholder="What needs to be done?"
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
          if (error) setError("");
        }}
        disabled={loading}
        maxLength={200}
        aria-label="New task title"
      />
      <button type="submit" disabled={loading}>
        {loading ? "Adding..." : "Add Task"}
      </button>
      {error && <p className="form-error">{error}</p>}
    </form>
  );
};

export default TaskForm;
