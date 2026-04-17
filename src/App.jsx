import Dashboard from './components/Dashboard';
import AddHabit from './components/AddHabit';
import HabitList from './components/HabitList';
import { useHabits } from './hooks/useHabits';
import './App.css';

const DATE_FMT = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'short', day: 'numeric' });

export default function App() {
  const { habits, addHabit, deleteHabit, toggleToday, renameHabit } = useHabits();

  function handleDelete(id) {
    if (window.confirm('Delete this habit?')) deleteHabit(id);
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="logo">habit<span>flow</span></div>
        <div className="date-pill">{DATE_FMT.format(new Date())}</div>
      </header>

      <main className="app-main">
        <Dashboard habits={habits} />
        <AddHabit onAdd={addHabit} />

        <section className="habits-section">
          <h2 className="section-title">Your Habits</h2>
          <HabitList habits={habits} onToggle={toggleToday} onDelete={handleDelete} onRename={renameHabit} />
        </section>
      </main>
    </div>
  );
}
