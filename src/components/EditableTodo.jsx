import { useEffect, useState, useContext, useCallback } from "react";
import { AuthContext } from "../context/AuthContext";
import {
  fetchTodos,
  addTodo,
  updateTodo,
  deleteTodo,
} from "../services/todosApi";

export default function EditableTodo({ category }) {
  const { user } = useContext(AuthContext);

  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  // ✏️ Edit state
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  /* ---------------- LOAD TODOS ---------------- */

  const loadTodos = useCallback(async () => {
    if (!user) return;
    try {
      const data = await fetchTodos(user.id);
      setTasks(data);
    } catch (err) {
      console.error("Failed to load todos", err);
    }
  }, [user]);

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  /* ---------------- ADD ---------------- */

  const handleAdd = async () => {
    if (!user || !text.trim()) return;

    setLoading(true);
    try {
      await addTodo({
        user_id: user.id,
        category,
        text: text.trim(),
      });
      setText("");
      await loadTodos();
    } catch (err) {
      console.error("Add failed", err);
    }
    setLoading(false);
  };

  /* ---------------- TOGGLE DONE ---------------- */

  const toggleTodo = async (todo) => {
    try {
      await updateTodo(todo.id, { is_done: !todo.is_done });
      setTasks((prev) =>
        prev.map((t) =>
          t.id === todo.id ? { ...t, is_done: !t.is_done } : t
        )
      );
    } catch (err) {
      console.error("Toggle failed", err);
    }
  };

  /* ---------------- EDIT ---------------- */

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  const saveEdit = async (id) => {
    if (!editText.trim()) return;

    try {
      await updateTodo(id, { text: editText.trim() });
      cancelEdit();
      await loadTodos();
    } catch (err) {
      console.error("Edit failed", err);
    }
  };

  /* ---------------- DELETE ---------------- */

  const removeTodo = async (id) => {
    try {
      await deleteTodo(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  /* ---------------- FILTER ---------------- */

  const categoryTasks = tasks.filter(
    (t) => t.category === category
  );

  /* ---------------- UI ---------------- */

  return (
    <div style={{ marginTop: 30 }}>
      {/* ➕ ADD TASK */}
      <div style={{ display: "flex", gap: 12 }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add new task..."
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          style={{
            flex: 1,
            padding: 14,
            borderRadius: 10,
          }}
        />

        <button
          onClick={handleAdd}
          disabled={loading}
          style={{
            padding: "12px 18px",
            borderRadius: 10,
            border: "none",
            background: "#4f46e5",
            color: "#ffffff",
            cursor: "pointer",
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? "Adding..." : "➕ Add"}
        </button>
      </div>

      {/* EMPTY STATE */}
      {categoryTasks.length === 0 && (
        <p style={{ marginTop: 18, color: "#9ca3af" }}>
          No tasks yet 🌱
        </p>
      )}

      {/* 📋 TASK LIST */}
      {categoryTasks.map((todo) => (
        <div
          key={todo.id}
          className="task-card"
          style={{
            marginTop: 14,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 6px 14px rgba(0,0,0,0.08)",
          }}
        >
          <div style={{ display: "flex", gap: 12, flex: 1 }}>
            <input
              type="checkbox"
              checked={todo.is_done}
              onChange={() => toggleTodo(todo)}
            />

            {/* ✏️ INLINE EDIT */}
            {editingId === todo.id ? (
              <input
                value={editText}
                autoFocus
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") saveEdit(todo.id);
                  if (e.key === "Escape") cancelEdit();
                }}
                style={{
                  flex: 1,
                  padding: "6px 8px",
                  borderRadius: 6,
                }}
              />
            ) : (
              <span
                className={`task-text ${
                  todo.is_done ? "completed" : ""
                }`}
                onClick={() => startEdit(todo)}
                style={{ cursor: "pointer" }}
              >
                {todo.text}
              </span>
            )}
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            {editingId === todo.id && (
              <button onClick={() => saveEdit(todo.id)}>💾</button>
            )}
            <button onClick={() => removeTodo(todo.id)}>❌</button>
          </div>
        </div>
      ))}
    </div>
  );
}
