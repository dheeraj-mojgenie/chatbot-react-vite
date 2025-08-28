import { create } from 'zustand';

const useStore = create((set) => ({
  toastAction: {
    isVisible: false,
    message: '',
    type: '',
  },
  isPrint: false,
  showPrintPageUrl: 'call-summary-report',
  filterUpdate: { dateRange: '2024-01-01,2025-01-1', type: 'This Month' },
  activeTab: { tab: '', menu: '', active: false },
  setActiveTab: (tabState) => set({ activeTab: tabState }),
  setToastAction: (toastState) => set({ toastAction: toastState }),
  setIsPrint: (value) => set({ isPrint: value }),
  setShowPrintPageUrl: (value) => set({ showPrintPageUrl: value }),
  setFilterUpdate: (value) =>
    set((state) => ({
      filterUpdate: {
        ...state.filterUpdate,
        ...value,
      },
    })),
}));

export default useStore;
