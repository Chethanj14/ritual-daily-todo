import { useEffect, useState, useContext } from "react";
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

const categories = [
  { key: "religious", label: "🌅 Morning" },
  { key: "student", label: "☀️ Afternoon" },
  { key: "working-age", label: "🌆 Evening" },
  { key: "old-age", label: "🌙 Night" },
];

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
      <PageLayout title="🔥🏃 Daily Success">
        <p>Loading...</p>
      </PageLayout>
    );
  }

  const labels = weekly ? Object.keys(weekly) : [];
  const values = weekly ? Object.values(weekly) : [];

  return (
    <PageLayout title="🔥🏃 Daily Success">
      {/* ================= CATEGORY CARDS ================= */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "24px",
          marginTop: "24px",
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
                      color: "#111827", // ✅ legend always visible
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
