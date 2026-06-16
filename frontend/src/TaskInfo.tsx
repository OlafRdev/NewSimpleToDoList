import { X } from "lucide-react";
import type { Task } from "./task";

interface Props {
    task: Task;
    onClose: () => void;
}

function TaskInfo({ task, onClose }: Props) {
    return (
        <div className="modal-bg" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <button className="cancel-btn" onClick={onClose}><X /></button>
                <h2>Task info</h2>
                <p><b>Created at:</b> {new Date(task.created_at).toLocaleString()}</p>
                <p><b>Modified at:</b> {new Date(task.updated_at).toLocaleString()}</p>
            </div>
        </div>
    );
}

export default TaskInfo;