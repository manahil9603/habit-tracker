import HabitCard from './HabitCard';

export default function HabitList({ habits, onToggle, onDelete, onRename }) {
  if (!habits.length) {
    return (
      <div className="empty">
        <div className="empty-emoji">🌱</div>
        <p>No habits yet — add one above to get started!</p>
      </div>
    );
  }

  return (
    <div className="habit-list">
      {habits.map((h) => (
        <HabitCard key={h.id} habit={h} onToggle={onToggle} onDelete={onDelete} onRename={onRename} />
      ))}
    </div>
  );
}
