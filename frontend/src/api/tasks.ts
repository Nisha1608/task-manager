import { Task } from "../types/task";

const BASE_URL = "http://localhost:5000/tasks";

export const fetchTasks = async (): Promise<Task[]> => {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Failed to fetch tasks");
  const json = await res.json();
  return json.data;
};

export const createTask = async (title: string): Promise<Task> => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || "Failed to create task");
  }
  const json = await res.json();
  return json.data;
};

export const updateTask = async (
  id: string,
  updates: Partial<Pick<Task, "completed" | "title">>
): Promise<Task> => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  });
  if (!res.ok) throw new Error("Failed to update task");
  const json = await res.json();
  return json.data;
};

export const deleteTask = async (id: string): Promise<void> => {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete task");
};
