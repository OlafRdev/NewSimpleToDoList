import { X } from "lucide-react";
import type { Task } from "./task";

interface Props {
    task: Task;
    onClose: () => void;
    isClosing: boolean;
}

function TaskInfo({ task, onClose, isClosing }: Props) {
    return (
        <div className={`modal-bg ${isClosing ? "fade-out" : ""}`} onClick={onClose}>
            <div className={`modal ${isClosing ? "modal-out" : ""}`} onClick={(e) => e.stopPropagation()}>
                <button className="float-right cancel-btn" onClick={onClose}><X /></button>
                <h2>Task info</h2><br />
                <p><b>Created at:</b> {new Date(task.created_at).toLocaleString()}</p>
                <p><b>Modified at:</b> {new Date(task.updated_at).toLocaleString()}</p>
            </div>
        </div>
    );
}

export default TaskInfo;