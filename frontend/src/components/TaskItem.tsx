import React, { useState } from "react";
import { Task } from "../types/task";

interface Props {
  task: Task;
  onToggle: (id: string, completed: boolean) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, title: string) => void;
}

const TaskItem: React.FC<Props> = ({ task, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);

  const handleEditSubmit = () => {
    const trimmed = editValue.trim();
    if (!trimmed || trimmed === task.title) {
      setEditValue(task.title);
      setIsEditing(false);
      return;
    }
    onEdit(task.id, trimmed);
    setIsEditing(false);
  };

  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id, !task.completed)}
        aria-label={`Mark "${task.title}" as ${task.completed ? "incomplete" : "complete"}`}
      />

      {isEditing ? (
        <input
          className="edit-input"
          value={editValue}
          autoFocus
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={handleEditSubmit}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleEditSubmit();
            if (e.key === "Escape") {
              setEditValue(task.title);
              setIsEditing(false);
            }
          }}
        />
      ) : (
        <span
          className="task-title"
          onDoubleClick={() => setIsEditing(true)}
          title="Double-click to edit"
        >
          {task.title}
        </span>
      )}

      <div className="task-actions">
        <button
          className="btn-edit"
          onClick={() => setIsEditing(true)}
          aria-label="Edit task"
        >
          ✏️
        </button>
        <button
          className="btn-delete"
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
