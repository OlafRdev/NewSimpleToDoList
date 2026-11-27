# NewSimpleToDoList

## 🔍 Overview

NewSimpleToDoList is a full-stack web-based to-do list application. The purpose of the app is to provide an easy way to manage everyday and long-term tasks. Tasks can be viewed, created, edited, removed, or marked as completed/active, or sorted by date, both ascending and descending. The idea came from an older vanilla JavaScript CRUD project that I decided to rewrite using a modern full-stack stack. Tasks are customizable with 20 different colors and are being stored in a PostgreSQL database.

## 📸 Screenshot

![Application Screenshot](./screenshots/screenshot.png)

## 🛠️ Tech stack

### 🎨 Frontend

- Vite
- React
- TypeScript
- Tailwind CSS
- SASS(SCSS)
- Lucide

### ⚙️ Backend

- Node.js
- JavaScript
- Express
- Dotenv
- pg
- CORS
- PostgreSQL

### ♾️ DevOps

- Docker
- Docker Compose

## ✨ Features

- Full task database-based CRUD
- Task details modal
- Mark tasks as active or completed
- Task search functionality
- Task filtering by status
- Light/Dark mode toggle
- Sorting tasks by date (ascending/descending)
- Task database export to JSON
- Responsive user interface

## 🐳 Running with Docker

Frontend: http://localhost:5173
Backend API: http://localhost:8001
PostgreSQL: `localhost:5433`

Docker Desktop required

### Installation

1. Install and launch Docker Desktop.
2. Clone the repository and open its main directory.
3. Copy `.env.example` and rename the copy to `.env`.
4. Run the application:

```docker compose up --build```

The database is automatically initialized using `database/db.sql` on first startup.

### Stopping the application

```docker compose down```

Database data is preserved between restarts.

## 👨‍💻 Author

OlafRdev, 2026