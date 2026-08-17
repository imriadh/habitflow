import HabitCard from "../../components/HabitCard";

export default function HabitList({ 
  habits, 
  completedTodayByHabit, 
  logsByHabit, // NEW: pass the grouped logs
  onToggle, 
  onEdit, 
  onDelete 
}) {
  if (habits.length === 0) {
    return (
      <div className="empty-state">
        <p>No habits yet. Create your first one — start small.</p>
      </div>
    );
  }

  return (
    <div className="habit-list">
      {habits.map((habit) => {
        // Get logs for this specific habit, take the last 7
        const habitLogs = logsByHabit?.[habit.id] || [];
        const recentCompletions = habitLogs.slice(-7);

        return (
          <HabitCard
            key={habit.id}
            habit={habit}
            isDoneToday={Boolean(completedTodayByHabit[habit.id])}
            recentCompletions={recentCompletions}
            onToggle={() => onToggle(habit.id)}
            onEdit={() => onEdit(habit)}
            onDelete={() => onDelete(habit.id)}
          />
        );
      })}
    </div>
  );
}