import { useEffect, useState } from "react";

export default function StreakTracker({ storageKey, tasks }) {
  const streakKey = `${storageKey}-streak`;
  const [streak, setStreak] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(streakKey));
    const today = new Date().toDateString();

    if (saved) {
      setStreak(saved.streak);
    }

    const completed = tasks.filter(t => t.done).length;
    setProgress(Math.round((completed / tasks.length) * 100));
  }, [tasks]);

  useEffect(() => {
    if (progress === 100) {
     const todayKey = new Date().toISOString().split("T")[0];
const history =
  JSON.parse(localStorage.getItem("ritual-history")) || {};

history[todayKey] = {
  ...(history[todayKey] || {}),
  [storageKey]: progress
};

localStorage.setItem("ritual-history", JSON.stringify(history));

    }
  }, [progress, streakKey]);

  return (
    <div style={{ margin: "10px 0" }}>
      <p>🔥 Streak: <strong>{streak}</strong> days</p>
      <p>📊 Progress: <strong>{progress}%</strong></p>
    </div>
  );
}
