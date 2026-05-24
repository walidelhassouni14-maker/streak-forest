import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { requestNotificationPermission } from '../lib/notifications';

export const useNotificationStore = create(
  persist(
    (set, get) => ({
      permission: 'default',
      enabled: false,

      requestPermission: async () => {
        const granted = await requestNotificationPermission();
        set({ permission: granted ? 'granted' : 'denied', enabled: granted });
        return granted;
      },

      setEnabled: (v) => set({ enabled: v }),
    }),
    { name: 'streakforest-notifications' }
  )
);

export default useNotificationStore;
