// src/services/todosApi.js

const BASE_URL = "http://localhost:5000/api/todos";

/* ==================================================
   TODOS
================================================== */

// Fetch all todos for a user
export async function fetchTodos(userId) {
  if (!userId) return [];

  const res = await fetch(`${BASE_URL}/${userId}`);
  if (!res.ok) {
    throw new Error("Failed to fetch todos");
  }
  return res.json();
}

// Add new todo
export async function addTodo(todo) {
  const res = await fetch(`${BASE_URL}/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(todo),
  });

  if (!res.ok) {
    throw new Error("Failed to add task");
  }
  return res.json();
}

// Update todo
export async function updateTodo(id, payload) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error("Failed to update task");
  }
  return res.json();
}

// Delete todo
export async function deleteTodo(id) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error("Failed to delete task");
  }
  return res.json();
}

/* ==================================================
   DASHBOARD STATS
================================================== */

// Overall stats
export async function fetchStats(userId) {
  if (!userId) return { total: 0, completed: 0, percent: 0 };

  const res = await fetch(`${BASE_URL}/stats/${userId}`);
  if (!res.ok) {
    throw new Error("Failed to fetch stats");
  }
  return res.json();
}

// Category-wise stats
export async function fetchCategoryStats(userId) {
  if (!userId) return {};

  const res = await fetch(`${BASE_URL}/stats/category/${userId}`);
  if (!res.ok) {
    throw new Error("Failed to fetch category stats");
  }
  return res.json();
}

// Weekly stats
export async function fetchWeeklyStats(userId) {
  if (!userId) return {};

  const res = await fetch(`${BASE_URL}/stats/weekly/${userId}`);
  if (!res.ok) {
    throw new Error("Failed to fetch weekly stats");
  }
  return res.json();
}

// Daily progress
export async function fetchDailyProgress(userId) {
  if (!userId) return { total: 0, completed: 0, percent: 0 };

  const res = await fetch(`${BASE_URL}/stats/daily/${userId}`);
  if (!res.ok) {
    throw new Error("Failed to fetch daily progress");
  }
  return res.json();
}

// Daily goal (today)
export async function fetchTodayStats(userId) {
  if (!userId) return { total: 0, completed: 0, percent: 0 };

  const res = await fetch(`${BASE_URL}/stats/today/${userId}`);
  if (!res.ok) {
    throw new Error("Failed to fetch today stats");
  }
  return res.json();
}

/* ==================================================
   ✅ DEFAULT TASK SEED SUPPORT (SAFE)
================================================== */

// ✅ Check how many todos user already has
export async function fetchUserTodoCount(userId) {
  // 🛡 SAFETY: prevent /count/undefined
  if (!userId) {
    return { count: 0 };
  }

  const res = await fetch(`${BASE_URL}/count/${userId}`);

  if (!res.ok) {
    throw new Error("Failed to fetch todo count");
  }

  return res.json(); // { count: number }
}
