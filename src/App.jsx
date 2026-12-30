import { useState, useEffect } from "react";
export default function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem("todos");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return []; // corrupted JSON → recover, don't crash
    }
  });
  const [filter, setFilter] = useState("all");
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);
  const [input, setInput] = useState("");
  const addTodo = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;
    const newTodo = {
      id: Date.now(),
      text: input.trim(),
      done: false,
    };
    setTodos(prev => [...prev, newTodo])
    setInput("");
  }
  const toggle = (id) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  }
  const deleteTodo = (id) => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  };
  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.done;
    if (filter === "completed") return todo.done;
    return true; // "all"
  });

  const activeCount = todos.filter((todo) => !todo.done).length;
  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="mb-6 text-2xl font-bold">Todos</h1>

      <form className="mb-4 flex gap-2" onSubmit={addTodo}>
        <input
          type="text"
          placeholder="Add a todo..."
          className="flex-1 rounded border px-3 py-2"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          type="submit"
          className="rounded bg-blue-600 px-4 py-2 text-white"
        >
          Add
        </button>
      </form>

      <div className="mb-4 flex gap-2">
        {["all", "active", "completed"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded border px-3 py-1 capitalize ${filter === f ? "bg-blue-600 text-white" : ""
              }`}

          >
            {f}
          </button>
        ))}

      </div>
      <p className="mb-4 text-sm text-gray-600">{activeCount} active</p>



      <ul className="space-y-2">
        {filteredTodos.map((todo) => (
          <li
            key={todo.id}
            className="flex items-center justify-between rounded border p-3"
          >
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={todo.done} onChange={() => toggle(todo.id)} />
              <span className={todo.done ? "line-through text-gray-400" : ""}>
                {todo.text}
              </span>
            </label>
            <button className="text-sm text-red-600" onClick={() => deleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
        {filteredTodos.length === 0 && (
          <p className="text-gray-500">No todos here.</p>
        )}
      </ul>
    </main>
  );
}
