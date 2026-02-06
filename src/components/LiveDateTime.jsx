// src/components/LiveDateTime.jsx
import { useEffect, useState } from "react";

export default function LiveDateTime({ dark }) {
  const [now, setNow] = useState(new Date());

  // ⏰ Update every second
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Format for Indian style
  const formatted = now.toLocaleString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  return (
    <div
      style={{
        marginTop: "6px",
        fontSize: "12px",
        padding: "5px 12px",
        borderRadius: "999px",
        backgroundColor: dark
          ? "rgba(30,58,138,0.65)"
          : "rgba(255,255,255,0.85)",
        color: dark ? "#e5e7eb" : "#1f2937",
        border: dark
          ? "1px solid rgba(59,130,246,0.6)"
          : "1px solid rgba(147,197,253,0.9)",
        width: "fit-content",
        whiteSpace: "nowrap",
        display: "flex",
        alignItems: "center",
        gap: "6px",
        boxShadow: dark
          ? "0 2px 6px rgba(0,0,0,0.35)"
          : "0 2px 6px rgba(0,0,0,0.08)",
      }}
    >
      ⏰ {formatted}
    </div>
  );
}
