export function today() {
  return new Date().toISOString().slice(0, 10);
}

export function getStreak(completions) {
  if (!completions.length) return 0;
  const td = today();
  let streak = 0;
  let d = new Date();
  if (!completions.includes(td)) d.setDate(d.getDate() - 1);
  while (true) {
    const key = d.toISOString().slice(0, 10);
    if (completions.includes(key)) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else break;
  }
  return streak;
}

export function getBestStreak(completions) {
  if (!completions.length) return 0;
  const sorted = [...completions].sort();
  let best = 1, cur = 1;
  for (let i = 1; i < sorted.length; i++) {
    const diff = (new Date(sorted[i]) - new Date(sorted[i - 1])) / 86400000;
    if (diff === 1) { cur++; best = Math.max(best, cur); }
    else cur = 1;
  }
  return best;
}

export function getLast7(completions) {
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = d.toISOString().slice(0, 10);
    return { key, filled: completions.includes(key), isToday: i === 6 };
  });
}
