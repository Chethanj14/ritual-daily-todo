import { useContext, useEffect, useState } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { AuthContext } from "../context/AuthContext";
import { fetchTodayStats } from "../services/todosApi";
import quotes from "../data/quotes";

export default function PageLayout({
  title,
  children,
  showDailyGoal = false, // ✅ explicit control
}) {
  const { dark } = useContext(ThemeContext);
  const { user } = useContext(AuthContext);

  const [stats, setStats] = useState(null);

  /* ---------------- DAILY STATS (ONLY WHEN ENABLED) ---------------- */
  useEffect(() => {
    if (!user || !showDailyGoal) return;

    fetchTodayStats(user.id)
      .then(setStats)
      .catch((err) => console.error("Today stats error:", err));
  }, [user, showDailyGoal]);

  const completed = stats?.completed || 0;
  const total = stats?.total || 0;
  const percent = stats?.percent || 0;

  /* ---------------- DAILY QUOTE ---------------- */
  const todayIndex = new Date().getDate() % quotes.length;
  const dailyQuote = quotes[todayIndex];

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "40px auto",
        padding: "20px",
      }}
    >
      {/* 🌱 DAILY MOTIVATIONAL QUOTE (ALL PAGES) */}
      <div
        style={{
          marginBottom: "28px",
          padding: "18px 22px",
          borderRadius: "16px",
          textAlign: "center",
          fontStyle: "italic",
          fontSize: "15px",
          fontWeight: "500",
          letterSpacing: "0.3px",
          background: dark
            ? "linear-gradient(135deg, #020617, #111827)"
            : "linear-gradient(135deg, #f0f9ff, #ecfeff)",
          border: dark
            ? "1px solid #1f2937"
            : "1px solid #bae6fd",
          color: dark ? "#e5e7eb" : "#0f172a",
          boxShadow: dark
            ? "0 0 0 rgba(0,0,0,0)"
            : "0 10px 24px rgba(0,0,0,0.08)",
        }}
      >
        🌿 “{dailyQuote}”
      </div>

      {/* 🎯 DAILY GOAL (ONLY DAILY SUCCESS PAGE) */}
      {showDailyGoal && (
        <div
          style={{
            marginBottom: "32px",
            padding: "18px 22px",
            borderRadius: "16px",
            background: dark ? "#111827" : "#ffffff",
            boxShadow: "0 10px 24px rgba(0,0,0,0.1)",
          }}
        >
          <h4
            style={{
              marginBottom: "8px",
              color: dark ? "#f9fafb" : "#111827",
            }}
          >
            🎯 Daily Goal
          </h4>

          <p
            style={{
              marginBottom: "12px",
              color: dark ? "#d1d5db" : "#374151",
              fontSize: "14px",
            }}
          >
            You completed <b>{completed}</b> / <b>{total}</b> tasks today 🚀
          </p>

          {/* Progress Bar */}
          <div
            style={{
              height: "12px",
              width: "100%",
              background: dark ? "#1f2937" : "#e5e7eb",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${percent}%`,
                height: "100%",
                background:
                  percent >= 80
                    ? "#22c55e"
                    : percent >= 50
                    ? "#f59e0b"
                    : "#ef4444",
                transition: "width 0.4s ease",
              }}
            />
          </div>

          <small
            style={{
              display: "block",
              marginTop: "6px",
              color: dark ? "#9ca3af" : "#6b7280",
            }}
          >
            {percent}% completed
          </small>
        </div>
      )}

      {/* 📌 PAGE TITLE */}
      <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
        {title}
      </h2>

      {/* PAGE CONTENT */}
      {children}
    </div>
  );
}
