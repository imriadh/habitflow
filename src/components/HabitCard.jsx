export default function HabitCard({ habit, isDoneToday, onToggle, onEdit, onDelete }) {
  return (
    <article className={`habit-card${isDoneToday ? " done" : ""}`}>
      <div className="habit-card-body">
        <h3 className="habit-card-title">{habit.title}</h3>
        {habit.description && <p className="habit-card-desc">{habit.description}</p>}
      </div>

      <div className="habit-card-actions">
        <button
          className={`btn btn-small ${isDoneToday ? "btn-ghost" : "btn-primary"}`}
          onClick={onToggle}
        >
          {isDoneToday ? "Undo" : "Done today"}
        </button>
        <button className="btn btn-ghost btn-small" onClick={onEdit}>
          Edit
        </button>
        <button className="btn btn-danger-ghost btn-small" onClick={onDelete}>
          Delete
        </button>
      </div>
    </article>
  );
}