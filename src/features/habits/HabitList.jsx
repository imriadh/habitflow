import HabitCard from "../../components/HabitCard";

export default function HabitList({ habits, completedTodayByHabit, onToggle, onEdit, onDelete }) {
  if (habits.length === 0) {
    return (
      <div className="empty-state">
        <p>No habits yet. Create your first one — start small.</p>
      </div>
    );
  }

  return (
    <div className="habit-list">
      {habits.map((habit) => (
        <HabitCard
          key={habit.id}
          habit={habit}
          isDoneToday={Boolean(completedTodayByHabit[habit.id])}
          onToggle={() => onToggle(habit.id)}
          onEdit={() => onEdit(habit)}
          onDelete={() => onDelete(habit.id)}
        />
      ))}
    </div>
  );
}