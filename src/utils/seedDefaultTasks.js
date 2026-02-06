// src/utils/seedDefaultTasks.js

import defaultTasks from "../data/defaultTasks";
import { addTodo, fetchUserTodoCount } from "../services/todosApi";

export async function seedDefaultTasks(user) {
  // 🛑 HARD STOP: user not ready
  if (!user || !user.id) return;

  try {
    // 🔍 Check existing tasks
    const { count } = await fetchUserTodoCount(user.id);

    // ⛔ Already seeded → STOP
    if (count > 0) {
      console.log("✅ Tasks already exist, skipping seed");
      return;
    }

    // 🌱 Seed defaults (FIRST TIME ONLY)
    for (const block of defaultTasks) {
      for (const text of block.tasks) {
        await addTodo({
          user_id: user.id,
          category: block.category,
          text,
          priority: "medium",
          due_date: null,
        });
      }
    }

    console.log("🌱 Default tasks seeded successfully");
  } catch (err) {
    // 🧯 Never crash UI
    console.error("❌ Failed to seed default tasks:", err);
  }
}
