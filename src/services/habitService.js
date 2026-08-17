import { supabase } from "./supabase";

export async function getHabits() {
  const { data, error } = await supabase
    .from("habits")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: true });

  if (error) throw error;
  return data;
}

export async function getHabitLogs() {
  const { data, error } = await supabase
    .from("habit_logs")
    .select("*")
    .order("completed_date", { ascending: true });

  if (error) throw error;
  return data;
}

export async function createHabit(userId, habit) {
  const { data, error } = await supabase
    .from("habits")
    .insert({ ...habit, user_id: userId })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateHabit(habitId, changes) {
  const { data, error } = await supabase
    .from("habits")
    .update(changes)
    .eq("id", habitId)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteHabit(habitId) {
  const { error } = await supabase.from("habits").delete().eq("id", habitId);
  if (error) throw error;
}

export async function completeHabit(userId, habitId, date) {
  const { error } = await supabase
    .from("habit_logs")
    .insert({ user_id: userId, habit_id: habitId, completed_date: date });

  if (error) {
    // 23505 = unique violation. The DB caught a double completion.
    if (error.code === "23505") {
      throw new Error("This habit is already marked as done for that day.");
    }
    throw error;
  }
}

export async function uncompleteHabit(habitId, date) {
  const { error } = await supabase
    .from("habit_logs")
    .delete()
    .eq("habit_id", habitId)
    .eq("completed_date", date);

  if (error) throw error;
}