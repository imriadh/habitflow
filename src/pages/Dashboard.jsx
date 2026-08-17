// src/pages/Dashboard.jsx
import { useMemo } from "react";
import { useHabits } from "../features/habits/useHabits";
import { calculateStreak } from "../utils/streakCalculator";
import DashboardStats from "../components/DashboardStats";
import HabitList from "../features/habits/HabitList";
import Spinner from "../components/ui/Spinner";
import "../styles/dashboard.css";

export default function Dashboard() {
  const { habits, logsByHabit, completedTodayByHabit, loading, toggleToday } = useHabits();

  // Calculate Stats
  const stats = useMemo(() => {
    const totalHabits = habits.length;
    const completedToday = Object.values(completedTodayByHabit).filter(Boolean).length;

    // Find the longest active streak among all habits
    let maxStreak = 0;
    habits.forEach((habit) => {
      const habitLogs = logsByHabit[habit.id] || [];
      const streak = calculateStreak(habitLogs);
      if (streak > maxStreak) maxStreak = streak;
    });

    return { totalHabits, completedToday, maxStreak };
  }, [habits, logsByHabit, completedTodayByHabit]);

  if (loading) return <Spinner fullScreen />;

  return (
    <section className="page">
      <header className="page-header">
        <h2 className="page-title">Dashboard</h2>
        <p className="page-date">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
      </header>

      <DashboardStats
        total={stats.totalHabits}
        completed={stats.completedToday}
        streak={stats.maxStreak}
      />

      <h3 className="section-title">Today's Focus</h3>
      
      <HabitList
        habits={habits}
        completedTodayByHabit={completedTodayByHabit}
        onToggle={toggleToday}
        // We hide Edit/Delete on Dashboard to keep it clean. 
        // Users go to /habits for management.
        onEdit={() => {}} 
        onDelete={() => {}} 
      />
    </section>
  );
}