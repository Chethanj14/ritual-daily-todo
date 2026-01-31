// src/services/todosApi.js

const BASE_URL = "http://localhost:5000/api/todos";

/* --------------------------------------------------
   TODOS
-------------------------------------------------- */

// Fetch all todos for a user
export async function fetchTodos(userId) {
  const res = await fetch(`${BASE_URL}/${userId}`);
  if (!res.ok) throw new Error("Failed to fetch todos");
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

  if (!res.ok) throw new Error("Failed to add task");
  return res.json();
}

// Update todo (toggle OR edit text)
export async function updateTodo(id, payload) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload), // { is_done } OR { text }
  });

  if (!res.ok) throw new Error("Failed to update task");
  return res.json();
}

// Delete todo
export async function deleteTodo(id) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) throw new Error("Failed to delete task");
  return res.json();
}

/* --------------------------------------------------
   DASHBOARD STATS
-------------------------------------------------- */

// Overall stats
export async function fetchStats(userId) {
  const res = await fetch(`${BASE_URL}/stats/${userId}`);
  if (!res.ok) throw new Error("Failed to fetch stats");
  return res.json();
}

// Category-wise stats
export async function fetchCategoryStats(userId) {
  const res = await fetch(`${BASE_URL}/stats/category/${userId}`);
  if (!res.ok) throw new Error("Failed to fetch category stats");
  return res.json();
}

// Weekly stats (Chart.js)
export async function fetchWeeklyStats(userId) {
  const res = await fetch(`${BASE_URL}/stats/weekly/${userId}`);
  if (!res.ok) throw new Error("Failed to fetch weekly stats");
  return res.json();
}
