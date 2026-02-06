import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { ThemeContext } from "../context/ThemeContext";

export default function Navbar() {
  const { logout } = useContext(AuthContext);
  const { dark, setDark } = useContext(ThemeContext);
  const navigate = useNavigate();

  const navStyle = (isActive) => ({
    padding: "10px 16px",
    borderRadius: "10px",
    textDecoration: "none",
    fontWeight: isActive ? "600" : "500",
    backgroundColor: isActive
      ? "#4f46e5"
      : dark
      ? "#1f2937"
      : "#f5f3ee",
    color: isActive ? "#ffffff" : dark ? "#f9fafb" : "#111827",
    transition: "all 0.25s ease",
    whiteSpace: "nowrap",
  });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        padding: "14px 24px",
        borderBottom: dark ? "1px solid #374151" : "1px solid #e5e7eb",
        backgroundColor: dark ? "#111827" : "#89efff",
      }}
    >
      {/* ---------- LOGO ONLY ---------- */}
      <div
        style={{
          padding: "10px 18px",
          borderRadius: "20px",
          backgroundColor: dark ? "#1e3a8a" : "#e0f2fe",
          border: dark ? "1px solid #3b82f6" : "1px solid #93c5fd",
          boxShadow: dark
            ? "0 6px 18px rgba(0,0,0,0.45)"
            : "0 6px 18px rgba(0,0,0,0.08)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            fontSize: "20px",
            fontWeight: 700,
            color: dark ? "#dbeafe" : "#2250cd",
          }}
        >
          RITUAL
        </div>

        <div
          style={{
            fontSize: "12px",
            color: dark ? "#bfdbfe" : "#0853f4",
            letterSpacing: "0.4px",
          }}
        >
          Daily Todo
        </div>
      </div>

      {/* ---------- NAV BUTTONS ---------- */}
      <div
        style={{
          display: "flex",
          gap: "14px",
          justifyContent: "center",
          flex: 1,
          marginLeft: "32px",
          marginRight: "32px",
        }}
      >
        <NavLink to="/religious" style={({ isActive }) => navStyle(isActive)}>
          🌅 Morning
        </NavLink>

        <NavLink to="/student" style={({ isActive }) => navStyle(isActive)}>
          ☀️ Afternoon
        </NavLink>

        <NavLink to="/working-age" style={({ isActive }) => navStyle(isActive)}>
          🌆 Evening
        </NavLink>

        <NavLink to="/old-age" style={({ isActive }) => navStyle(isActive)}>
          🌙 Night
        </NavLink>

        <NavLink to="/dashboard" style={({ isActive }) => navStyle(isActive)}>
          🏃 Daily Success 🔥
        </NavLink>
      </div>

      {/* ---------- ACTION BUTTONS ---------- */}
      <div style={{ display: "flex", gap: "12px" }}>
        <button
          onClick={() => setDark(!dark)}
          style={{
            padding: "10px 14px",
            borderRadius: "10px",
            border: dark ? "1px solid #4b5563" : "1px solid #d1d5db",
            backgroundColor: dark ? "#374151" : "#f3f4f6",
            color: dark ? "#ffffff" : "#000000",
            cursor: "pointer",
            fontWeight: 500,
          }}
        >
          {dark ? "☀️ Light mode" : "🌙 Dark mode"}
        </button>

        <button
          onClick={() => {
            logout();
            navigate("/login");
          }}
          style={{
            padding: "10px 14px",
            borderRadius: "10px",
            border: "1px solid #ef4444",
            backgroundColor: "#fee2e2",
            cursor: "pointer",
            fontWeight: 500,
          }}
        >
          🚪 Logout
        </button>
      </div>
    </div>
  );
}
