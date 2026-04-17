import { useState, useCallback } from 'react';

const STORAGE_KEY = 'habitflow_habits';

function today() {
  return new Date().toISOString().slice(0, 10);
}

function loadHabits() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

export function useHabits() {
  const [habits, setHabits] = useState(loadHabits);

  const persist = useCallback((next) => {
    setHabits(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }, []);

  const addHabit = useCallback((name, icon) => {
    persist([
      ...habits,
      { id: Date.now(), name, icon, completions: [] },
    ]);
  }, [habits, persist]);

  const deleteHabit = useCallback((id) => {
    persist(habits.filter((h) => h.id !== id));
  }, [habits, persist]);

  const toggleToday = useCallback((id) => {
    const td = today();
    persist(
      habits.map((h) => {
        if (h.id !== id) return h;
        const has = h.completions.includes(td);
        return {
          ...h,
          completions: has
            ? h.completions.filter((d) => d !== td)
            : [...h.completions, td],
        };
      })
    );
  }, [habits, persist]);

  const renameHabit = useCallback((id, name) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    persist(habits.map((h) => (h.id === id ? { ...h, name: trimmed } : h)));
  }, [habits, persist]);

  return { habits, addHabit, deleteHabit, toggleToday, renameHabit };
}
