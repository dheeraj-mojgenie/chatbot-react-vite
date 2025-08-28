import { create } from 'zustand';
const useStore = create((set) => ({
  activeTab: { id: 1, type: 'general', title: 'General', clikedTab: '' },
  setActiveTab: (newTabDetails) => set({ activeTab: newTabDetails }),
}));

export default useStore;
