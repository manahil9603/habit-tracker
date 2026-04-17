import { getBestStreak, today } from '../utils/streaks';

export default function Dashboard({ habits }) {
  const td = today();
  const doneCount = habits.filter((h) => h.completions.includes(td)).length;
  const total = habits.length;
  const bestStreak = habits.reduce((m, h) => Math.max(m, getBestStreak(h.completions)), 0);
  const pct = total ? Math.round((doneCount / total) * 100) : 0;

  return (
    <div className="dashboard">
      <div className="stats-grid">
        <StatCard value={total} label="Total Habits" />
        <StatCard value={doneCount} label="Done Today" accent="green" />
        <StatCard value={bestStreak} label="Best Streak 🔥" accent="orange" />
      </div>

      <div className="progress-section">
        <div className="progress-labels">
          <span>Today's Progress</span>
          <span>{pct}%</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}

function StatCard({ value, label, accent }) {
  return (
    <div className={`stat-card ${accent ? `stat-${accent}` : ''}`}>
      <div className="stat-val">{value}</div>
      <div className="stat-lbl">{label}</div>
    </div>
  );
}
