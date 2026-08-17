import { useState } from "react";

export default function HabitForm({ initialHabit, onSubmit, onCancel }) {
  const [title, setTitle] = useState(initialHabit?.title ?? "");
  const [description, setDescription] = useState(initialHabit?.description ?? "");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!title.trim()) {
      setError("Please give the habit a name.");
      return;
    }

    setError("");
    setSaving(true);
    try {
      await onSubmit({ title: title.trim(), description: description.trim() });
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3 className="modal-title">{initialHabit ? "Edit habit" : "New habit"}</h3>

        <form onSubmit={handleSubmit}>
          <label className="field">
            <span>Name</span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Read 20 pages"
              maxLength={60}
              autoFocus
            />
          </label>

          <label className="field">
            <span>Description (optional)</span>
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Why does this matter to you?"
              maxLength={140}
            />
          </label>

          {error && <p className="form-error">{error}</p>}

          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onCancel}>
              Cancel
            </button>
            <button className="btn btn-primary" disabled={saving}>
              {saving ? "Saving…" : initialHabit ? "Save changes" : "Add habit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}