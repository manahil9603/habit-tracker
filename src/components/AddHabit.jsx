import { useState } from 'react';

const ICONS = ['🏃','📚','💧','🧘','🥗','💪','🎨','✍️','🎸','🌿','😴','🚴','🧹','📝','🍎','🧠','🌅','🎯'];

export default function AddHabit({ onAdd }) {
  const [name, setName] = useState('');
  const [icon, setIcon] = useState(ICONS[0]);

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onAdd(trimmed, icon);
    setName('');
  }

  return (
    <div className="add-section">
      <h2 className="section-title">Add New Habit</h2>
      <form className="add-form" onSubmit={handleSubmit}>
        <input
          className="add-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Morning run, Read 30 min…"
          maxLength={40}
          autoComplete="off"
        />
        <button className="btn btn-primary" type="submit">+ Add</button>
      </form>
      <div className="icon-picker">
        {ICONS.map((ic) => (
          <button
            key={ic}
            type="button"
            className={`icon-opt ${ic === icon ? 'selected' : ''}`}
            onClick={() => setIcon(ic)}
            aria-label={ic}
          >
            {ic}
          </button>
        ))}
      </div>
    </div>
  );
}
