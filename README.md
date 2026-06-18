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

## 🚀 Running the application

Start the database server first, then the backend server, after that start the frontend development server.

Frontend: http://localhost:5173
Backend API: http://localhost:8001

### 🗄️ Database part

1. Make sure that you have PostgreSQL(including pgAdmin) installed
2. Launch pgAdmin
3. Create a database named `todo`
4. Open Query Tool, paste the contents of `db.sql`, and execute the script.
5. Make sure the database credentials match those in your `.env` file.

### ⚙️ Backend part

1. Make sure that you have Node.js and PostgreSQL(including pgAdmin) installed
2. Go into command prompt on the backend directory
3. Type `npm install`
4. Create an `.env` file with `DATABASE_URL=postgresql://<username>:<password>@<localhost>:<port>/<database name>`
5. Type `node src/server.js`

### 🎨 Frontend part

1. Make sure that you have Node.js installed
2. Go into command prompt on the frontend directory
3. Type `npm install`
4. Type `npm run dev`

## 👨‍💻 Author

OlafRdev, 2026