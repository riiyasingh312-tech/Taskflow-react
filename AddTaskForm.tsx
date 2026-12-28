import { useState, type FormEvent } from "react";

interface Props {
  onAdd: (title: string) => void;
}

export function AddTaskForm({ onAdd }: Props) {
  const [title, setTitle] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (title.trim()) onAdd(title.trim());
    setTitle("");
  };

  return (
    <form onSubmit={submit}>
      <input value={title}
        onChange={(e) => setTitle(e.target.value)} />
      <button>Add</button>
    </form>
  );
}