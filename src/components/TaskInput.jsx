export default function TaskInput({ value, onChange, onAdd }) {
  return (
    <div
      style={{
        display: "flex",
        gap: "12px",
        alignItems: "center",
        marginBottom: "16px",
      }}
    >
      <input
        type="text"
        placeholder="Add new task..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          flex: 1,
          padding: "14px",
          borderRadius: "12px",
          border: "1px solid #e5e7eb",
          outline: "none",
          backgroundColor: "#ffffff",   // ✅ always white
          color: "#111827",             // ✅ always dark text
          fontSize: "15px",
        }}
      />

      <button
        onClick={onAdd}
        style={{
          padding: "12px 18px",
          borderRadius: "10px",
          border: "none",
          cursor: "pointer",
          background: "#4f46e5",
          color: "#ffffff",
          fontWeight: "600",
        }}
      >
        ➕ Add
      </button>
    </div>
  );
}
