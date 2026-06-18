import { useState, useEffect } from "react";
import { BadgePlus, Search, FolderDot, Trash2, PenLine, CircleCheck, History, Info, CalendarArrowUp, CalendarArrowDown, FileDown, Sun, Moon } from "lucide-react";
import TaskForm from "./TaskForm";
import TaskInfo from "./TaskInfo";
import type { Task } from "./task";
import About from "./About";

function App() {
  const [showForm, setShowForm] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const [search, setSearch] = useState("");
  const [infoTask, setInfoTask] = useState<Task | null>(null);
  const [filter, setFilter] = useState("all");
  const [isInfoClosing, setIsInfoClosing] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [isAboutClosing, setIsAboutClosing] = useState(false);


  const fetchTasks = async () => {
    try {
      const response = await fetch("http://localhost:8001/tasks");
      if (!response.ok) {
        throw new Error("Failed to fetch tasks");
      }
      const data = await response.json();
      setTasks(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id: number) => {
    await fetch(`http://localhost:8001/tasks/${id}`, {
      method: "DELETE"
    });

    await fetchTasks();
  };

  const handleToggle = async (id: number) => {
    await fetch(`http://localhost:8001/tasks/${id}/toggle`, {
      method: "PATCH"
    });

    await fetchTasks();
  };

  const formatDate = (date: string) => date.split("-").reverse().join("-");

  const closeEditModal = () => {
    setIsClosing(true);

    setTimeout(() => {
      setEditingTask(null);
      setIsClosing(false);
    }, 250);
  };

  const closeInfoModal = () => {
    setIsInfoClosing(true);

    setTimeout(() => {
      setInfoTask(null);
      setIsInfoClosing(false);
    }, 250);
  };

  const closeAbout = () => {
    setIsAboutClosing(true);

    setTimeout(() => {
      setShowAbout(false);
      setIsAboutClosing(false);
    }, 250);
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.name.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" ||
      (filter === "active" && !task.completed) ||
      (filter === "completed" && task.completed);

    return matchesSearch && matchesFilter;
  });

  const toggleTheme = () => {
    setTheme((p) => (p === "light" ? "dark" : "light"));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const getInitialTheme = (): "light" | "dark" => {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;

    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  };

  const [theme, setTheme] = useState<"light" | "dark">(() => getInitialTheme());

  const sortAsc = async () => {
    await fetch("http://localhost:8001/tasks/reorder", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "asc" })
    });

    await fetchTasks();
  };

  const sortDesc = async () => {
    await fetch("http://localhost:8001/tasks/reorder", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "desc" })
    });

    await fetchTasks();
  };

  const exportJSON = () => {
    const data = JSON.stringify(tasks, null, 2);
    const blob = new Blob([data], { type: "application/json" });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a") as HTMLAnchorElement;
    a.href = url;
    a.download = "tasks.json";
    a.click();

    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);
  return (
    <>
      <h1 className="text-3xl md:text-4xl lg:text-5xl text-center m-8">
        NewSimpleToDoList
      </h1>
      <br />
      <div className="flex items-center justify-center">
        <Search className="m-2" /> <input type="search" placeholder="Search for a task" className="w-80 m-2" value={search} onChange={(e) => setSearch(e.target.value)} />
        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 bg-blue-500 px-4 py-2 hover:bg-blue-700  text-white rounded transition-all duration-300 ease-in-out"><BadgePlus /> Add new task</button>
      </div>
      {tasks.length === 0 ? "" :
        (
          <><br />
            <select className="block mx-auto w-full max-w-md" value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="all">All tasks</option>
              <option value="active">Active tasks</option>
              <option value="completed">Completed tasks</option>
            </select><br />
          </>
        )
      }

      {showForm && !editingTask && (
        <TaskForm
          mode="create"
          onClose={() => setShowForm(false)}
          onSuccess={fetchTasks}
        />
      )}
      {editingTask && (
        <div
          className={`modal-bg ${isClosing ? "fade-out" : ""}`}
          onClick={closeEditModal}
        >
          <div
            className={`modal ${isClosing ? "modal-out" : ""}`}
            onClick={(e) => e.stopPropagation()}
          >
            <TaskForm
              mode="edit"
              task={editingTask}
              onClose={closeEditModal}
              onSuccess={fetchTasks}
            />
          </div>
        </div>
      )}
      {tasks.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-screen">
          <FolderDot size={100} /><br />
          <h2 className="text-3xl font-medium">No tasks yet</h2>
          <p className="text-md">You can add a task by fulfilling the adding task form.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4 p-4">
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className={`border rounded-xl p-4 w-full max-w-6xl mx-auto task ${task.completed ? "completed" : ""}`}
              style={{ backgroundColor: task.color }}
            >
              <h2 className="text-2xl text-gray-200 font-semibold">{task.name}</h2>
              {task.description && (<p className="text-gray-600">{task.description}</p>)}
              {task.due_date && <small className="text-gray-500">{formatDate(task.due_date)}</small>}
              <div className="task-options">
                <button onClick={() => setInfoTask(task)} className="cursor-pointer" title="About task"><Info /></button>
                <button onClick={() => handleToggle(task.id)} className="cursor-pointer" title={task.completed ? "Mark as active" : "Mark as completed"}>{task.completed ? <History /> : <CircleCheck />}</button>
                <button onClick={() => setEditingTask(task)} className="cursor-pointer" title="Edit task"><PenLine /></button>
                <button onClick={() => handleDelete(task.id)} className="cursor-pointer" title="Delete task"><Trash2 /></button>
              </div>
            </div>
          ))}
        </div>
      )}
      {infoTask && (
        <TaskInfo
          task={infoTask}
          onClose={closeInfoModal}
          isClosing={isInfoClosing}
        />
      )}
      {showAbout && (
        <About
          onClose={closeAbout}
          isClosing={isAboutClosing}
        />
      )}
      <div className="toolbar">
        <button onClick={toggleTheme}>{theme === "light" ? <Moon /> : <Sun />}</button>
        {tasks.length === 0 ? "" :
          (
            <>
              <button onClick={sortAsc}><CalendarArrowUp /></button>
              <button onClick={sortDesc}><CalendarArrowDown /></button>
              <button onClick={exportJSON}><FileDown /></button>
            </>
          )}
        <button onClick={() => setShowAbout(true)}><Info /></button>
      </div>
    </>
  );
}

export default App
