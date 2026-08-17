import { useState } from "react";
import { useHabits } from "../features/habits/useHabits";
import HabitList from "../features/habits/HabitList";
import HabitForm from "../components/HabitForm";
import Spinner from "../components/ui/Spinner";
import "../styles/habits.css";

export default function HabitsPage() {
  const {
    habits,
    logs,
    logsByHabit, // <--- ADDED THIS LINE
    loading,
    error,
    completedTodayByHabit,
    addHabit,
    editHabit,
    removeHabit,
    toggleToday,
  } = useHabits();

  const [showForm, setShowForm] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);
  const [actionError, setActionError] = useState("");

  if (loading) return <Spinner fullScreen />;

  async function handleCreate(habit) {
    try {
      await addHabit(habit);
      setShowForm(false);
    } catch (err) {
      setActionError(err.message);
    }
  }

  async function handleEdit(habitData) {
    try {
      await editHabit(editingHabit.id, habitData);
      setEditingHabit(null);
    } catch (err) {
      setActionError(err.message);
    }
  }

  async function handleToggle(habitId) {
    setActionError("");
    try {
      await toggleToday(habitId);
    } catch (err) {
      setActionError(err.message);
    }
  }

  async function handleDelete(habitId) {
    const sure = window.confirm("Delete this habit and its entire history?");
    if (!sure) return;

    try {
      await removeHabit(habitId);
    } catch (err) {
      setActionError(err.message);
    }
  }

  return (
    <section className="page">
      <header className="page-header">
        <h2 className="page-title">Your habits</h2>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          New habit
        </button>
      </header>

      {(error || actionError) && <p className="form-error">{actionError || error}</p>}

      {showForm && (
        <HabitForm onSubmit={handleCreate} onCancel={() => setShowForm(false)} />
      )}

      {editingHabit && (
        <HabitForm
          initialHabit={editingHabit}
          onSubmit={handleEdit}
          onCancel={() => setEditingHabit(null)}
        />
      )}

      <HabitList
        habits={habits}
        completedTodayByHabit={completedTodayByHabit}
        logsByHabit={logsByHabit} // <--- PASSED IT HERE
        onToggle={handleToggle}
        onEdit={setEditingHabit}
        onDelete={handleDelete}
      />
    </section>
  );
}