import { create } from 'zustand';
import { db } from '../lib/db';
import { markHabitComplete, getTodayKey, getCompletionsForDay, updateStreak } from '../lib/streakEngine';

export const useHabitsStore = create((set, get) => ({
  habits: [],
  completedToday: {},
  streaks: {},
  loading: true,

  loadHabits: async () => {
    set({ loading: true });
    const habits = await db.habits.where('isActive').equals(1).toArray();
    const streaks = await db.streaks.toArray();
    const streakMap = {};
    for (const s of streaks) streakMap[s.habitId] = s;

    const todayKey = getTodayKey();
    const completedToday = {};
    for (const h of habits) {
      const comps = await getCompletionsForDay(h.id, todayKey);
      completedToday[h.id] = comps.length > 0;
    }
    set({ habits, streaks: streakMap, completedToday, loading: false });
  },

  addHabit: async (habitData) => {
    const id = await db.habits.add({
      ...habitData,
      isActive: 1,
      isArchived: 0,
      createdAt: new Date().toISOString(),
    });
    const habit = await db.habits.get(id);
    set(s => ({ habits: [...s.habits, habit] }));
    return habit;
  },

  updateHabit: async (id, patch) => {
    await db.habits.update(id, patch);
    set(s => ({
      habits: s.habits.map(h => h.id === id ? { ...h, ...patch } : h),
    }));
  },

  deleteHabit: async (id) => {
    await db.habits.delete(id);
    await db.completions.where('habitId').equals(id).delete();
    await db.streaks.where('habitId').equals(id).delete();
    set(s => ({ habits: s.habits.filter(h => h.id !== id) }));
  },

  archiveHabit: async (id) => {
    await db.habits.update(id, { isArchived: 1, isActive: 0 });
    set(s => ({ habits: s.habits.filter(h => h.id !== id) }));
  },

  completeHabit: async (habitId, value = 1, note = '') => {
    set(s => ({ completedToday: { ...s.completedToday, [habitId]: true } }));
    try {
      await markHabitComplete(habitId, value, note);
      const streak = await db.streaks.where('habitId').equals(habitId).first();
      set(s => ({
        streaks: { ...s.streaks, [habitId]: streak },
      }));
    } catch (err) {
      set(s => ({ completedToday: { ...s.completedToday, [habitId]: false } }));
      console.error(err);
    }
  },

  uncompleteHabit: async (habitId) => {
    const todayKey = getTodayKey();
    const comps = await getCompletionsForDay(habitId, todayKey);
    for (const c of comps) await db.completions.delete(c.id);
    set(s => ({ completedToday: { ...s.completedToday, [habitId]: false } }));
  },

  refreshStreaks: async () => {
    const streaks = await db.streaks.toArray();
    const streakMap = {};
    for (const s of streaks) streakMap[s.habitId] = s;
    set({ streaks: streakMap });
  },
}));

export default useHabitsStore;
