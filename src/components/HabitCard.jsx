import { useState, useRef, useEffect } from 'react';
import { getStreak, getBestStreak, getLast7, today } from '../utils/streaks';

export default function HabitCard({ habit, onToggle, onDelete, onRename }) {
  const done = habit.completions.includes(today());
  const streak = getStreak(habit.completions);
  const best = getBestStreak(habit.completions);
  const last7 = getLast7(habit.completions);
  const isHot = streak >= 7;

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(habit.name);
  const inputRef = useRef(null);

  useEffect(() => {
    if (editing) inputRef.current?.select();
  }, [editing]);

  function commitEdit() {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== habit.name) onRename(habit.id, trimmed);
    else setDraft(habit.name);
    setEditing(false);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') commitEdit();
    if (e.key === 'Escape') { setDraft(habit.name); setEditing(false); }
  }

  return (
    <div className={`habit-card ${done ? 'done' : ''}`}>
      <div className="habit-icon">{habit.icon}</div>

      <div className="habit-info">
        {editing ? (
          <input
            ref={inputRef}
            className="habit-name-input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commitEdit}
            onKeyDown={handleKeyDown}
          />
        ) : (
          <div
            className="habit-name"
            title="Click to rename"
            onClick={() => { setDraft(habit.name); setEditing(true); }}
          >
            {habit.name} <span className="edit-hint">✎</span>
          </div>
        )}
        <div className="habit-meta">
          <span className={`streak-badge ${isHot ? 'hot' : ''}`}>
            {isHot ? '🔥' : '⚡'} {streak} day streak
          </span>
          {best > 0 && <span className="best-badge">best: {best}</span>}
          {done && <span className="done-label">✓ Done today</span>}
        </div>
        <div className="week-dots">
          {last7.map((d) => (
            <div
              key={d.key}
              title={d.key}
              className={`dot ${d.filled && d.isToday ? 'today-done' : d.filled ? 'filled' : ''}`}
            />
          ))}
        </div>
      </div>

      <button
        className="btn-delete"
        onClick={() => onDelete(habit.id)}
        aria-label="Delete habit"
        title="Delete"
      >
        ✕
      </button>

      <button
        className={`check-btn ${done ? 'checked' : ''}`}
        onClick={() => onToggle(habit.id)}
        aria-label={done ? 'Mark incomplete' : 'Mark complete'}
        title={done ? 'Mark incomplete' : 'Mark complete'}
      >
        {done ? '✓' : ''}
      </button>
    </div>
  );
}
