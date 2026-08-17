import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import * as habitService from "../../services/habitService";

// INLINED HELPER: No more missing file errors.
function getTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function useHabits() {
  const { user } = useAuth();
  const [habits, setHabits] = useState([]);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;

    async function load() {
      try {
        const [habitData, logData] = await Promise.all([
          habitService.getHabits(),
          habitService.getHabitLogs(),
        ]);
        setHabits(habitData);
        setLogs(logData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [user]);

  const today = getTodayISO();

  const completedTodayByHabit = useMemo(() => {
    const completed = {};
    for (const log of logs) {
      if (log.completed_date === today) completed[log.habit_id] = true;
    }
    return completed;
  }, [logs, today]);

  // NEW: Group logs by habit ID for easier streak calculation later
  const logsByHabit = useMemo(() => {
    const map = {};
    for (const log of logs) {
      if (!map[log.habit_id]) map[log.habit_id] = [];
      map[log.habit_id].push(log.completed_date);
    }
    return map;
  }, [logs]);

  async function addHabit(habit) {
    const created = await habitService.createHabit(user.id, habit);
    setHabits((prev) => [...prev, created]);
  }

  async function editHabit(habitId, changes) {
    const updated = await habitService.updateHabit(habitId, changes);
    setHabits((prev) => prev.map((h) => (h.id === habitId ? updated : h)));
  }

  async function removeHabit(habitId) {
    await habitService.deleteHabit(habitId);
    setHabits((prev) => prev.filter((h) => h.id !== habitId));
    setLogs((prev) => prev.filter((log) => log.habit_id !== habitId));
  }

  async function toggleToday(habitId) {
    if (completedTodayByHabit[habitId]) {
      await habitService.uncompleteHabit(habitId, today);
      setLogs((prev) =>
        prev.filter(
          (log) => !(log.habit_id === habitId && log.completed_date === today)
        )
      );
      return;
    }

    await habitService.completeHabit(user.id, habitId, today);
    setLogs((prev) => [...prev, { habit_id: habitId, completed_date: today }]);
  }

  return {
    habits,
    logs, // Exposing raw logs for dashboard stats
    logsByHabit, // Exposing grouped logs for streaks
    loading,
    error,
    completedTodayByHabit,
    addHabit,
    editHabit,
    removeHabit,
    toggleToday,
  };
}