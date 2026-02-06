import { useState } from "react";

export default function GuruAI() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");

  return (
    <div
      style={{
        position: "fixed",
        left: 20,
        bottom: 20,

        /* 🔥 SIZE FIX */
        width: open ? 300 : "auto",
        minWidth: open ? 300 : 120,
        height: open ? 420 : 56,

        background: "#020617",
        borderRadius: 16,
        boxShadow: "0 12px 32px rgba(0,0,0,0.6)",
        color: "#e5e7eb",
        transition: "all 0.3s ease",
        overflow: "hidden",
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* 🧘 HEADER / COLLAPSED BAR */}
      <div
        onClick={() => setOpen(!open)}
        style={{
          height: 56,
          padding: "0 16px",
          cursor: "pointer",
          fontWeight: 600,
          background: "#0f172a",
          display: "flex",
          alignItems: "center",
          gap: 10,
          whiteSpace: "nowrap", // 🔥 prevent cut
        }}
      >
        🧘 <span>Guru AI</span>
      </div>

      {/* 🤖 BODY */}
      {open && (
        <>
          {/* Messages */}
          <div
            style={{
              flex: 1,
              padding: 14,
              overflowY: "auto",
              fontSize: 14,
            }}
          >
            <div
              style={{
                padding: 12,
                borderRadius: 12,
                background: "#020617",
                border: "1px solid #1f2937",
                marginBottom: 12,
              }}
            >
              🌿 <b>Guru</b>
              <p style={{ marginTop: 6, lineHeight: 1.5 }}>
                You’re doing well today.  
                Stay consistent 🍃
              </p>
            </div>

            <div style={{ fontSize: 12, opacity: 0.85 }}>
              🔥 Tip: Focus on your strongest ritual first
            </div>
          </div>

          {/* ✍️ INPUT */}
          <div
            style={{
              padding: 12,
              borderTop: "1px solid #1f2937",
              background: "#020617",
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Guru..."
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: 10,
                border: "1px solid #374151",
                background: "#ffffff",
                color: "#111827",
                fontSize: 13,
                outline: "none",
              }}
            />

            <button
              style={{
                marginTop: 8,
                width: "100%",
                padding: "10px",
                borderRadius: 10,
                border: "none",
                background: "#4f46e5",
                color: "#fff",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Ask Guru
            </button>
          </div>
        </>
      )}
    </div>
  );
}
