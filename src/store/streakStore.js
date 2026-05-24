import { create } from 'zustand';
import { db } from '../lib/db';
import { getHabitStats, getAllStats } from '../lib/streakEngine';

export const useStreakStore = create((set) => ({
  globalStats: null,
  habitStats: {},

  loadGlobalStats: async (habits) => {
    const stats = await getAllStats(habits);
    set({ globalStats: stats });
  },

  loadHabitStats: async (habitId) => {
    const stats = await getHabitStats(habitId);
    set(s => ({ habitStats: { ...s.habitStats, [habitId]: stats } }));
    return stats;
  },
}));

export default useStreakStore;
