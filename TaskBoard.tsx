import { useState } from "react";
import type { Task } from "../types/task";
import { TaskList } from "./TaskList";
import { AddTaskForm } from "./AddTaskForm";
import { Header } from "./Header";
import { useLocalStorage } from "../hooks/useLocalStorage";

export function TaskBoard() {
  const [filter, setFilter] = useState("all");
  const [tasks, setTasks] = useLocalStorage<Task[]>("tasks", [
    { id: "1", title: "study", done: false },
    { id: "2", title: "Assignment", done: false },
  ]);

  const add = (title: string) =>
    setTasks((prev) => [...prev,
      { id: crypto.randomUUID(), title, done: false }]);

  const toggle = (id: string) =>
    setTasks((prev) => prev.map((t) =>
      t.id === id ? { ...t, done: !t.done } : t));

  const remove = (id: string) =>
    setTasks((prev) => prev.filter((t) => t.id !== id));

    const open = tasks.filter((t) => !t.done).length;

  const shown = tasks.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });

  return (
    <>
      <Header open={open} />
      <AddTaskForm onAdd={add} />
      <button onClick={() => setFilter("all")}>All</button>
      <button onClick={() => setFilter("active")}>Active</button>
      <button onClick={() => setFilter("done")}>Done</button>
      <TaskList tasks={shown} onToggle={toggle} onDelete={remove} />
    </>
  );
}