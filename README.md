# Task Manager

A simple full-stack task management app built with React + TypeScript on the frontend and Node.js + Express on the backend.

---

## Tech Stack

**Frontend:** React, TypeScript, plain CSS  
**Backend:** Node.js, Express, UUID  
**Storage:** In-memory (no database needed)

---

## Project Structure

```
task-manager/
├── backend/
│   └── src/
│       ├── index.js          # Express app entry point
│       ├── routes/tasks.js   # All task CRUD routes
│       └── store/tasks.js    # In-memory task array
└── frontend/
    └── src/
        ├── api/tasks.ts          # API calls
        ├── components/
        │   ├── TaskForm.tsx      # Add task form
        │   ├── TaskItem.tsx      # Individual task row
        │   └── FilterBar.tsx     # Filter tabs
        ├── types/task.ts         # TypeScript interfaces
        ├── App.tsx               # Root component
        └── App.css               # Styles
```

---

### 1. Start with Docker (Recommended)
You can run the entire full-stack application smoothly seamlessly via Docker Containers.
```bash
docker-compose up --build -d
```
App opens at `http://localhost:3000` and API at `http://localhost:5000`.

### 2. Start Locally — Backend

```bash
cd backend
npm install
npm start
```

Server runs at `http://localhost:5000`

### 3. Start Locally — Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

App opens at `http://localhost:3000`

### Running Backend Tests
```bash
cd backend
npm test
```

---

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | Get all tasks |
| POST | `/tasks` | Create a task — body: `{ "title": "..." }` |
| PATCH | `/tasks/:id` | Update title and/or completed status |
| DELETE | `/tasks/:id` | Delete a task |

### Example Responses

**POST /tasks**
```json
{
  "success": true,
  "data": {
    "id": "uuid-here",
    "title": "Buy groceries",
    "completed": false,
    "createdAt": "2026-04-10T10:00:00.000Z"
  }
}
```

**Validation error:**
```json
{ "success": false, "error": "Title is required and must be a non-empty string." }
```

---

## Features

- Add, complete, edit (double-click title), and delete tasks
- Filter by All / Pending / Completed with live counts
- Loading and error states with a retry option
- Input validation on both frontend and backend
- Responsive layout

---

## Assumptions & Trade-offs

- **File-based storage** — Tasks persist across server restarts via a generated `tasks.json` file on the node architecture. For an enterprise-tier production codebase I'd strictly move to an SQL database (e.g. Postgres) or a NoSQL instance (e.g. MongoDB).
- **No auth** — out of scope for this exercise.
- **Edit inline** — double-click on the task title to edit, press Enter to save or Escape to cancel. Kept it simple over adding a separate edit modal.
- **TypeScript on frontend only** — the backend is plain JS to keep setup fast. For a production codebase I'd type the backend too.
