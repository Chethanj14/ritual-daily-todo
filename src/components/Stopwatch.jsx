import { useState, useRef, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function getScheduleKey() {
  const now = new Date();
  const minutes = now.getHours() * 60 + now.getMinutes();

  const morningStart = 3 * 60 + 40;
  const morningEnd = 11 * 60;
  const afternoonEnd = 15 * 60;
  const eveningEnd = 19 * 60;
  const nightEnd = 22 * 60;

  if (minutes >= morningStart && minutes < morningEnd) return "morning";
  if (minutes >= morningEnd && minutes < afternoonEnd) return "afternoon";
  if (minutes >= afternoonEnd && minutes < eveningEnd) return "evening";
  if (minutes >= eveningEnd && minutes < nightEnd) return "night";

  return "rest";
}

export default function Stopwatch() {
  const { user } = useContext(AuthContext);

  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(true);
  const [schedule, setSchedule] = useState(getScheduleKey());

  const timerRef = useRef(null);

  /* ---------------- TIMER ---------------- */
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, []);

  /* ---------------- SCHEDULE WATCHER ---------------- */
  useEffect(() => {
    const interval = setInterval(() => {
      const newSchedule = getScheduleKey();

      if (newSchedule !== schedule) {
        saveFocusTime(schedule, seconds);
        setSchedule(newSchedule);
        setSeconds(0);
      }
    }, 60000);

    return () => clearInterval(interval);
  }, [schedule, seconds]);

  /* ---------------- SAVE TO DB ---------------- */
  const saveFocusTime = async (scheduleKey, timeSpent) => {
    if (!user || timeSpent === 0) return;

    await fetch("http://localhost:5000/api/focus", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        user_id: user.id,
        schedule: scheduleKey,
        seconds: timeSpent,
      }),
    });
  };

  const formatTime = () => {
    const hrs = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const secs = String(seconds % 60).padStart(2, "0");
    return `${hrs}:${mins}:${secs}`;
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: "20px",
        right: "20px",
        background: "#0f172a",
        color: "#fff",
        padding: "16px",
        borderRadius: "18px",
        width: "200px",
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: 12 }}>{schedule.toUpperCase()} TIMER</div>
      <div style={{ fontSize: 24, fontWeight: "bold" }}>{formatTime()}</div>
    </div>
  );
}
