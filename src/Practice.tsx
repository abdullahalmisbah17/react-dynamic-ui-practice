import { useState } from "react";

type Task = {
  id: string;
  title: string;
  isDone: boolean;
};

export default function Practice() {
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);

  // Add task dynamically
  const handleAdd = () => {
    if (!input.trim()) {
      alert("Please enter a task!");
      return;
    }

    const newTask = {
      id: crypto.randomUUID(),
      title: input.trim(),
      isDone: false,
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
    setInput("");
  };

  // Delete task dynamically
  const handleDelete = (id: string) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  // Done / Undo dynamically
  const handleToggle = (id: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, isDone: !task.isDone } : task,
      ),
    );
  };

  return (
    <div className=" bg-slate-100 p-1 mb-3">
      <div className="mx-auto max-w-xl rounded-xl bg-white p-6 shadow">
        <h1 className="mb-5 text-3xl font-bold">Dynamic Todo App</h1>

        <div className="mb-2 flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAdd();
            }}
            placeholder="Enter your task..."
            className="min-w-0 flex-1 rounded border p-3 outline-none focus:border-blue-500"
          />

          <button
            onClick={handleAdd}
            className="rounded bg-blue-600 px-4 text-white"
          >
            Add
          </button>
        </div>

        <p className="mb-4 text-gray-600">
          Total: {tasks.length} | Completed:{" "}
          {tasks.filter((task) => task.isDone).length}
        </p>

        {tasks.length === 0 ? (
          <p className="rounded bg-gray-100 p-4 text-center text-gray-500">
            No tasks yet. Add your first task!
          </p>
        ) : (
          <ul className="space-y-3">
            {tasks.map((task) => (
              <li
                key={task.id}
                className="flex items-center gap-2 rounded border p-3"
              >
                <span
                  className={`min-w-0 flex-1 break-words ${
                    task.isDone ? "text-gray-400 line-through" : ""
                  }`}
                >
                  {task.title}
                </span>

                <button
                  onClick={() => handleToggle(task.id)}
                  className="shrink-0 rounded bg-green-600 px-3 py-2 text-white"
                >
                  {task.isDone ? "Undo" : "Done"}
                </button>

                <button
                  onClick={() => handleDelete(task.id)}
                  className="shrink-0 rounded bg-red-600 px-3 py-2 text-white"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
