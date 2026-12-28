import type { Task } from "../types/task";
import { TaskCard } from "./TaskCard";
interface Props {
    tasks: Task[];
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}
export function TaskList({ tasks, onToggle,onDelete }:Props) {
    return(
        <ul>
            {tasks.map((task) => (
                <TaskCard key={task.id} task={task}
                onToggle={onToggle} onDelete={onDelete} />
            ))}
        </ul>
    );
}