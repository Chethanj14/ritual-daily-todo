import { Outlet } from "react-router-dom";
import { useContext, useEffect, useRef } from "react";

import Navbar from "../components/Navbar";
import GuruAI from "../components/GuruAI";
import Stopwatch from "../components/Stopwatch";

import { AuthContext } from "../context/AuthContext";
import { seedDefaultTasks } from "../utils/seedDefaultTasks";

export default function AppLayout() {
  const { user } = useContext(AuthContext);

  // Prevent duplicate seeding (StrictMode safe)
  const seededRef = useRef(false);

  useEffect(() => {
    if (!user?.id) return;
    if (seededRef.current) return;

    seededRef.current = true;

    // small delay ensures backend signup DB commit
    const timer = setTimeout(() => {
      seedDefaultTasks(user);
    }, 500);

    return () => clearTimeout(timer);
  }, [user]);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      {/* 🔝 NAVBAR */}
      <Navbar />

      {/* 📄 PAGE CONTENT */}
      <main
        style={{
          flex: 1,
          paddingBottom: "140px", // space for GuruAI + Stopwatch
        }}
      >
        <Outlet />
      </main>

      {/* 🤖 GURU AI */}
      <GuruAI />

      {/* ⏱ GLOBAL STOPWATCH */}
      <Stopwatch />
    </div>
  );
}
