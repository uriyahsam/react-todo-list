import { useState } from "react"

const LOCAL_STORAGE_KEY = "todos"

export default function App() {
  const [todos, setTodos] = useState([
    { id: crypto.randomUUID(), title: "Buy groceries", completed: false },
    { id: crypto.randomUUID(), title: "Walk the dog", completed: false },
  ])
  const [newTodo, setNewTodo] = useState("")

  function addTodo() {
    if (newTodo.trim() === "") return
    setTodos(prev => [
      ...prev,
      { id: crypto.randomUUID(), title: newTodo.trim(), completed: false }
    ])
    setNewTodo("")
  }

  function toggleTodo(id) {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    )
  }

  function deleteTodo(id) {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }

  return (
    <div style={{ maxWidth: "500px", margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>📝 Todo List</h1>

      <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
        <input
          type="text"
          value={newTodo}
          onChange={e => setNewTodo(e.target.value)}
          onKeyDown={e => e.key === "Enter" && addTodo()}
          placeholder="Add a new todo..."
          style={{ flex: 1, padding: "8px", fontSize: "16px" }}
        />
        <button onClick={addTodo} style={{ padding: "8px 16px", fontSize: "16px" }}>
          Add
        </button>
      </div>

      <div>
        <h2>
          {todos.filter(t => !t.completed).length} remaining /{" "}
          {todos.length} total
        </h2>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map(todo => (
          <li
            key={todo.id}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px",
              borderBottom: "1px solid #ddd",
            }}
          >
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id)}
              style={{ width: "18px", height: "18px" }}
            />
            <span
              style={{
                flex: 1,
                textDecoration: todo.completed ? "line-through" : "none",
                color: todo.completed ? "#aaa" : "#000",
                fontSize: "16px",
              }}
            >
              {todo.title}
            </span>
            <button
              onClick={() => deleteTodo(todo.id)}
              style={{ color: "red", background: "none", border: "none", cursor: "pointer", fontSize: "18px" }}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}