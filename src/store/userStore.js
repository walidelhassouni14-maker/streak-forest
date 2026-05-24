import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useUserStore = create(
  persist(
    (set, get) => ({
      user: null,
      settings: {
        dayResetHour: 0,
        weekStart: 'monday',
        notificationStyle: 'motivational',
        atRiskHour: 19,
        criticalHour: 21,
        city: 'Casablanca',
        reminderEnabled: true,
      },
      onboardingComplete: false,
      focusArea: null,

      setUser: (user) => set({ user }),
      setOnboardingComplete: (v) => set({ onboardingComplete: v }),
      setFocusArea: (area) => set({ focusArea: area }),
      updateSettings: (patch) => set(s => ({ settings: { ...s.settings, ...patch } })),
      logout: () => set({ user: null }),
    }),
    { name: 'streakforest-user' }
  )
);

export default useUserStore;
