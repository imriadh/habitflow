import { useHabitCoach } from "../features/ai/useHabitCoach";

export default function HabitCard({ 
  habit, 
  isDoneToday, 
  recentCompletions,
  onToggle, 
  onEdit, 
  onDelete 
}) {
  const { tip, loading, error, askCoach, clearTip } = useHabitCoach();

  function handleAskAI() {
    askCoach(habit.title, recentCompletions);
  }

  return (
    <article className={`habit-card${isDoneToday ? " done" : ""}`}>
      <div className="habit-card-body">
        <h3 className="habit-card-title">{habit.title}</h3>
        {habit.description && <p className="habit-card-desc">{habit.description}</p>}
        
        {/* AI Tip Display Area */}
        {tip && (
          <div className="ai-tip-box">
            <span className="ai-tip-label">🤖 AI Coach</span>
            <p className="ai-tip-text">{tip}</p>
            <button className="ai-tip-close" onClick={clearTip}>✕</button>
          </div>
        )}
        {error && <p className="form-error ai-error">{error}</p>}
      </div>

      <div className="habit-card-actions">
        <button
          className={`btn btn-small ${isDoneToday ? "btn-ghost" : "btn-primary"}`}
          onClick={onToggle}
        >
          {isDoneToday ? "Undo" : "Done today"}
        </button>
        
        <button 
          className="btn btn-ghost btn-small ai-btn" 
          onClick={handleAskAI}
          disabled={loading}
        >
          {loading ? "Thinking..." : "✨ AI Tip"}
        </button>

        {onEdit && (
          <button className="btn btn-ghost btn-small" onClick={onEdit}>
            Edit
          </button>
        )}
        {onDelete && (
          <button className="btn btn-danger-ghost btn-small" onClick={onDelete}>
            Delete
          </button>
        )}
      </div>
    </article>
  );
}