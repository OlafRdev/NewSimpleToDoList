import { useState, useEffect } from "react";
import { ClipboardPlus, CircleX, BadgePlus, Search, FolderDot, Trash2 } from "lucide-react";

function App() {
  const [showForm, setShowForm] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);

  const colors = [
    "crimson", "firebrick", "darkred", "chocolate", "orange",
    "gold", "yellow", "limegreen", "forestgreen", "teal",
    "aqua", "deepskyblue", "royalblue", "darkblue", "indigo",
    "orchid", "darkorchid", "magenta", "palevioletred", "sienna"
  ];

  interface TaskForm {
    name: string;
    description: string;
    color: string;
    due_date: string;
  }

  interface Task {
    id: number;
    name: string;
    description: string;
    color: string;
    due_date: string | null;
    completed: boolean;
  }

  const [form, setForm] = useState<TaskForm>({
    name: "",
    description: "",
    color: "crimson",
    due_date: ""
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    await fetch("http://localhost:8001/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    await fetchTasks();

    setForm({
      name: "",
      description: "",
      color: "crimson",
      due_date: ""
    });

    setShowForm(false);
  };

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

  useEffect(() => {
    fetchTasks();
  }, []);
  return (
    <>
      <h1>
        NewSimpleToDoList
      </h1>
      <br />
      <div className="flex items-center justify-center">
        <Search className="m-2" /> <input type="search" placeholder="Search for a task" className="w-80 m-2" />
        <button onClick={() => setShowForm(true)} className="flex items-center gap-2 bg-blue-500 px-4 py-2 hover:bg-blue-700  text-white rounded transition-all duration-300 ease-in-out"><BadgePlus /> Add new task</button>
      </div>
      <br />
      {showForm && (
        <div className="flex justify-center mt-10">
          <form className="w-105 p-6 border rounded shadow" onSubmit={handleSubmit}>
            <h2>Add new task</h2> <br />
            <div><label>Name <br /><input type="text" placeholder="Task name" required name="name" value={form.name} onChange={handleChange} /></label></div> <br /><br />
            <div><label>Description <br /><textarea placeholder="Task description" rows={4} name="description" value={form.description} onChange={handleChange}></textarea></label></div> <br /><br />
            <div><label>Due date <br /><input type="date" name="due_date" value={form.due_date} onChange={handleChange} /></label></div> <br /><br />
            <div>
              <label>Color</label><br />
              <div className="inline-grid grid-cols-5 gap-2">
                {colors.map((c) => (
                  <div
                    key={c}
                    onClick={() =>
                      setForm({
                        ...form,
                        color: c
                      })
                    }
                    className={`circle ${form.color === c ? "active" : ""}`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            </div><br /><br />
            <div className="flex justify-center gap-4">
              <button type="submit" className="flex items-center gap-2 bg-green-700 px-4 py-2 hover:bg-green-900  text-white rounded transition-all duration-300 ease-in-out" ><ClipboardPlus /> Save task</button>
              <button type="button" onClick={() => setShowForm(false)} className="flex items-center gap-2 bg-red-600 px-4 py-2 hover:bg-red-800  text-white rounded transition-all duration-300 ease-in-out"><CircleX /> Cancel</button>
            </div>
          </form>
        </div>
      )}

      {tasks.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-screen">
          <FolderDot size={100} /><br />
          <h2>No tasks yet</h2>
          <p>You can add a task by fulfilling the adding task form.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4 p-4">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="border rounded-xl p-4 task"
              style={{ backgroundColor: task.color }}
            >
              <h2>{task.name}</h2>
              {task.description && (<p>{task.description}</p>)}
              {task.due_date && (<small>{new Date(task.due_date).toLocaleDateString()}</small>)}
              <div className="task-options">
                <button onClick={() => handleDelete(task.id)} className="cursor-pointer"><Trash2 /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}

export default App
