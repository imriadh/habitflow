import { useMemo, useState } from "react";
import { useHabits } from "../features/habits/useHabits";
import { calculateStreak } from "../utils/streakCalculator";
import DashboardStats from "../components/DashboardStats";
import HabitList from "../features/habits/HabitList";
import HabitForm from "../components/HabitForm";
import Spinner from "../components/ui/Spinner";
import "../styles/dashboard.css";

export default function Dashboard() {
  const {
    habits,
    logsByHabit,
    completedTodayByHabit,
    loading,
    toggleToday,
    editHabit,
    removeHabit,
  } = useHabits();

  const [editingHabit, setEditingHabit] = useState(null);
  const [actionError, setActionError] = useState("");

  const stats = useMemo(() => {
    const totalHabits = habits.length;
    const completedToday = Object.values(completedTodayByHabit).filter(Boolean).length;

    let maxStreak = 0;
    habits.forEach((habit) => {
      const habitLogs = logsByHabit[habit.id] || [];
      const streak = calculateStreak(habitLogs);
      if (streak > maxStreak) maxStreak = streak;
    });

    return { totalHabits, completedToday, maxStreak };
  }, [habits, logsByHabit, completedTodayByHabit]);

  async function handleEdit(habitData) {
    setActionError("");
    try {
      await editHabit(editingHabit.id, habitData);
      setEditingHabit(null);
    } catch (err) {
      setActionError(err.message);
    }
  }

  async function handleDelete(habitId) {
    const sure = window.confirm("Delete this habit and its entire history?");
    if (!sure) return;

    setActionError("");
    try {
      await removeHabit(habitId);
    } catch (err) {
      setActionError(err.message);
    }
  }

  if (loading) return <Spinner fullScreen />;

  return (
    <section className="page">
      <header className="page-header">
        <h2 className="page-title">Dashboard</h2>
        <p className="page-date">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
      </header>

      {actionError && <p className="form-error">{actionError}</p>}

      <DashboardStats
        total={stats.totalHabits}
        completed={stats.completedToday}
        streak={stats.maxStreak}
      />

      <h3 className="section-title">Today's Focus</h3>
      
      <HabitList
        habits={habits}
        completedTodayByHabit={completedTodayByHabit}
        logsByHabit={logsByHabit}
        onToggle={toggleToday}
        onEdit={setEditingHabit}
        onDelete={handleDelete}
      />

      {editingHabit && (
        <HabitForm
          initialHabit={editingHabit}
          onSubmit={handleEdit}
          onCancel={() => setEditingHabit(null)}
        />
      )}
    </section>
  );
}