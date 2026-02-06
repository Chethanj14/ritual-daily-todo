import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";
import { fetchCategoryStats, fetchWeeklyStats } from "../services/todosApi";
import PageLayout from "../components/PageLayout";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

/* ================= CATEGORY DEFINITIONS ================= */
const categories = [
  { key: "religious", label: "🌅 Morning" },
  { key: "student", label: "☀️ Afternoon" },
  { key: "working-age", label: "🌆 Evening" },
  { key: "old-age", label: "🌙 Night" },
];

/* ================= GPT-STYLE SUMMARY ================= */
function generateNaturalSummary(stats) {
  if (!stats) return "";

  const labels = {
    religious: "Morning",
    student: "Afternoon",
    "working-age": "Evening",
    "old-age": "Night",
  };

  let totalCompleted = 0;
  let totalTasks = 0;
  let bestKey = null;
  let maxCompleted = -1;

  Object.entries(stats).forEach(([key, value]) => {
    totalCompleted += value.completed;
    totalTasks += value.total;

    if (value.completed > maxCompleted) {
      maxCompleted = value.completed;
      bestKey = key;
    }
  });

  if (totalCompleted === 0) {
    return "You haven’t completed any tasks yet today. Start with one small task — momentum builds success 💪";
  }

  const percent = Math.round((totalCompleted / totalTasks) * 100);

  if (percent >= 80) {
    return `Excellent work today! You were most productive in the ${labels[bestKey]}. Keep this powerful rhythm going 🚀`;
  }

  if (percent >= 50) {
    return `Nice progress today. Your strongest focus was during the ${labels[bestKey]}. A little extra push later can make it even better 🌱`;
  }

  return `You made a start today, mainly in the ${labels[bestKey]}. Consistency beats perfection — tomorrow is another chance ✨`;
}

/* ================= DASHBOARD ================= */
export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const { dark } = useContext(ThemeContext);

  const [stats, setStats] = useState(null);
  const [weekly, setWeekly] = useState(null);

  useEffect(() => {
    if (!user) return;
    fetchCategoryStats(user.id).then(setStats);
    fetchWeeklyStats(user.id).then(setWeekly);
  }, [user]);

  if (!stats) {
    return (
      <PageLayout title="🔥🏃 Daily Success" showDailyGoal>
        <p>Loading...</p>
      </PageLayout>
    );
  }

  const labels = weekly ? Object.keys(weekly) : [];
  const values = weekly ? Object.values(weekly) : [];

  const aiSummary = generateNaturalSummary(stats);

  return (
    <PageLayout title="🔥🏃 Daily Success" showDailyGoal>
      {/* 🤖 AI SUMMARY CARD */}
      <div
        style={{
          marginBottom: "32px",
          padding: "20px 24px",
          borderRadius: "18px",
          textAlign: "center",
          fontSize: "15px",
          fontWeight: 500,
          lineHeight: 1.6,
          background: dark
            ? "linear-gradient(135deg, #020617, #111827)"
            : "linear-gradient(135deg, #ecfeff, #f0f9ff)",
          border: dark ? "1px solid #1f2937" : "1px solid #bae6fd",
          color: dark ? "#e5e7eb" : "#0f172a",
          boxShadow: "0 12px 28px rgba(0,0,0,0.08)",
        }}
      >
        🤖 <b>AI Insight:</b> {aiSummary}
      </div>

      {/* ================= CATEGORY CARDS ================= */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "24px",
        }}
      >
        {categories.map((cat) => {
          const data = stats[cat.key] || { total: 0, completed: 0 };
          const percent =
            data.total === 0
              ? 0
              : Math.round((data.completed / data.total) * 100);

          return (
            <div
              key={cat.key}
              style={{
                padding: "20px",
                borderRadius: "16px",
                background: dark ? "#1f2937" : "#ffffff",
                color: dark ? "#f9fafb" : "#111827",
                boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
              }}
            >
              <h3>{cat.label}</h3>
              <p>✅ {data.completed} / {data.total}</p>

              <div
                style={{
                  width: "100%",
                  height: "10px",
                  background: dark ? "#374151" : "#e5e7eb",
                  borderRadius: "8px",
                }}
              >
                <div
                  style={{
                    width: `${percent}%`,
                    height: "100%",
                    background: "#22c55e",
                    borderRadius: "8px",
                  }}
                />
              </div>

              <small>{percent}% completed</small>
            </div>
          );
        })}
      </div>

      {/* ================= WEEKLY CHART ================= */}
      {weekly && (
        <div className="chart-card" style={{ marginTop: "48px" }}>
          <h3 className="chart-title">📅 Weekly Completed Tasks</h3>

          <div style={{ height: "320px" }}>
            <Bar
              data={{
                labels,
                datasets: [
                  {
                    label: "Completed Tasks",
                    data: values,
                    backgroundColor: "#4f46e5",
                    borderRadius: 8,
                  },
                ],
              }}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: {
                    labels: {
                      color: "#111827",
                    },
                  },
                },
                scales: {
                  x: {
                    ticks: { color: "#6b7280" },
                    grid: { display: false },
                  },
                  y: {
                    beginAtZero: true,
                    ticks: { color: "#6b7280" },
                    grid: { color: "#e5e7eb" },
                  },
                },
              }}
            />
          </div>
        </div>
      )}
    </PageLayout>
  );
}
