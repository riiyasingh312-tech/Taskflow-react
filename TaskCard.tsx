import type { Task } from "../types/task";

interface Props {
    task: Task;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

export function TaskCard({ task, onToggle, onDelete }: Props) {
    return(
        <li>
            <input type="checkbox" checked={task.done}
            onChange={() => onToggle(task.id)}/>
            {task.title}
            <button onClick={() => onDelete(task.id)}>Delete</button>
        </li>
    );
}