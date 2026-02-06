import { useEffect, useState, useContext, useCallback } from "react";
import { AuthContext } from "../context/AuthContext";
import {
  fetchTodos,
  addTodo,
  updateTodo,
  deleteTodo,
} from "../services/todosApi";

/* 🔴🟡🟢 Priority colors */
const priorityColors = {
  high: "#ef4444",
  medium: "#f59e0b",
  low: "#22c55e",
};

export default function EditableTodo({ category }) {
  const { user } = useContext(AuthContext);

  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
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
      console.error("Load todos failed:", err);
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
        priority,
        due_date: dueDate || null,
      });

      setText("");
      setPriority("medium");
      setDueDate("");
      await loadTodos();
    } catch (err) {
      console.error("Add failed:", err);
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
      console.error("Toggle failed:", err);
    }
  };

  /* ---------------- EDIT ---------------- */

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditText(todo.text);
  };

  const saveEdit = async (id) => {
    if (!editText.trim()) return;

    try {
      await updateTodo(id, { text: editText.trim() });
      setEditingId(null);
      setEditText("");
      await loadTodos();
    } catch (err) {
      console.error("Edit failed:", err);
    }
  };

  /* ---------------- DELETE ---------------- */

  const removeTodo = async (id) => {
    try {
      await deleteTodo(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  /* ---------------- HELPERS ---------------- */

  const isOverdue = (todo) => {
    if (!todo.due_date || todo.is_done) return false;
    return new Date(todo.due_date) < new Date();
  };

  const categoryTasks = tasks.filter(
    (t) => t.category === category
  );

  /* ---------------- UI ---------------- */

  return (
    <div style={{ marginTop: 30 }}>
      {/* ➕ ADD TASK */}
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add new task..."
          onKeyDown={(e) => e.key === "Enter" && handleAdd()}
          style={{ flex: 1, padding: 14, borderRadius: 10 }}
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          style={{ padding: 12, borderRadius: 10 }}
        >
          <option value="low">🟢 Low</option>
          <option value="medium">🟡 Medium</option>
          <option value="high">🔴 High</option>
        </select>

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          style={{ padding: 12, borderRadius: 10 }}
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

      {/* EMPTY */}
      {categoryTasks.length === 0 && (
        <p style={{ marginTop: 18, color: "#9ca3af" }}>
          No tasks yet 🌱
        </p>
      )}

      {/* 📋 TASK LIST */}
      {categoryTasks.map((todo) => {
        const overdue = isOverdue(todo);

        return (
          <div
            key={todo.id}
            className="task-card"
            style={{
              marginTop: 14,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderLeft: `6px solid ${
                priorityColors[todo.priority || "medium"]
              }`,
              boxShadow: "0 6px 14px rgba(0,0,0,0.08)",
            }}
          >
            <div style={{ display: "flex", gap: 12, flex: 1 }}>
              <input
                type="checkbox"
                checked={todo.is_done}
                onChange={() => toggleTodo(todo)}
              />

              {editingId === todo.id ? (
                <input
                  value={editText}
                  autoFocus
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyDown={(e) =>
                    e.key === "Enter" && saveEdit(todo.id)
                  }
                  style={{ flex: 1 }}
                />
              ) : (
                <div>
                  <span
                    className={`task-text ${
                      todo.is_done ? "completed" : ""
                    }`}
                    onClick={() => startEdit(todo)}
                    style={{ cursor: "pointer" }}
                  >
                    {todo.text}
                  </span>

                  {todo.due_date && (
                    <div
                      style={{
                        fontSize: 12,
                        marginTop: 4,
                        color: overdue ? "#dc2626" : "#6b7280",
                      }}
                    >
                      📅 {todo.due_date}
                      {overdue && " ⚠️ Overdue"}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              {editingId === todo.id && (
                <button onClick={() => saveEdit(todo.id)}>💾</button>
              )}
              <button onClick={() => removeTodo(todo.id)}>❌</button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
