import { useState, useEffect } from "react";
import { ClipboardPlus, CircleX, X } from "lucide-react";

interface Task {
    id: number;
    name: string;
    description: string;
    color: string;
    due_date: string | null;
    completed: boolean;
}

interface TaskFormProps {
    onClose: () => void;
    onSuccess: () => Promise<void>;
    mode: "create" | "edit";
    task?: Task;
}

interface TaskFormData {
    name: string;
    description: string;
    color: string;
    due_date: string;
}

function TaskForm({ onClose, onSuccess, mode, task }: TaskFormProps) {

    const colors = [
        "crimson", "firebrick", "darkred", "chocolate", "orange",
        "gold", "yellow", "limegreen", "forestgreen", "teal",
        "aqua", "deepskyblue", "royalblue", "darkblue", "indigo",
        "orchid", "darkorchid", "magenta", "palevioletred", "sienna"
    ];

    const [form, setForm] = useState<TaskFormData>({
        name: "",
        description: "",
        color: "crimson",
        due_date: ""
    });

    useEffect(() => {
        if (mode === "edit" && task) {
            setForm({
                name: task.name ?? "",
                description: task.description ?? "",
                color: task.color ?? "crimson",
                due_date: task.due_date ? task.due_date.slice(0, 10) : ""
            });
        }

        if (mode === "create") {
            setForm({
                name: "",
                description: "",
                color: "crimson",
                due_date: ""
            });
        }
    }, [task, mode]);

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

        if (mode === "create") {
            await fetch("http://localhost:8001/tasks", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form)
            });
        }

        if (mode === "edit") {
            await fetch(`http://localhost:8001/tasks/${task?.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form)
            });
        }

        await onSuccess();
        onClose();
    };

    return (
        <div className="flex justify-center mt-10">
            <form className="w-105 p-6 border rounded shadow" onSubmit={handleSubmit}>
                {mode === "edit" && (<button type="button" onClick={onClose} className="cancel-btn"><X /></button>)}
                <h2>{mode === "edit" ? "Edit task" : "Add new task"}</h2> <br />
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
                    <button type="submit" className="flex items-center gap-2 bg-green-700 px-4 py-2 hover:bg-green-900  text-white rounded transition-all duration-300 ease-in-out" ><ClipboardPlus />{mode === "edit" ? "Save changes" : "Save task"}</button>
                    {mode === "create" && (<button type="button" onClick={onClose} className="flex items-center gap-2 bg-red-600 px-4 py-2 hover:bg-red-800  text-white rounded transition-all duration-300 ease-in-out"><CircleX /> Cancel</button>)}
                </div>
            </form>
        </div>
    )
}

export default TaskForm