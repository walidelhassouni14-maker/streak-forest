import { create } from 'zustand';

export const useUIStore = create((set) => ({
  activeTab: 'today',
  milestoneData: null,
  showMilestone: false,
  showRecovery: false,
  recoveryData: null,
  habitFormOpen: false,
  editingHabit: null,
  selectedHabit: null,

  setActiveTab: (tab) => set({ activeTab: tab }),
  triggerMilestone: (data) => set({ milestoneData: data, showMilestone: true }),
  closeMilestone: () => set({ showMilestone: false, milestoneData: null }),
  triggerRecovery: (data) => set({ recoveryData: data, showRecovery: true }),
  closeRecovery: () => set({ showRecovery: false, recoveryData: null }),
  openHabitForm: (habit = null) => set({ habitFormOpen: true, editingHabit: habit }),
  closeHabitForm: () => set({ habitFormOpen: false, editingHabit: null }),
  setSelectedHabit: (habit) => set({ selectedHabit: habit }),
}));

export default useUIStore;
