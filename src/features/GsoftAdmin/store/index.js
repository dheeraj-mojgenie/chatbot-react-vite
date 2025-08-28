import { create } from 'zustand';

const useStore = create((set) => ({
  // toast state
  toastAction: {
    isVisible: false,
    message: '',
    type: '',
  },

  // current selected settings tab
  settingsTab: 'invoice-sequence',

  // invoice being edited
  editInvoice: {
    type: 'purchase',
    data: null,
    id: null,
  },

  // print mode
  isPrint: false,
  isListPrint: false,

  // management page details
  managementDetails: {
    active: '',
    subPage: '',
    activeLocation: '',
    layout: 'list',
    activeTab: false,
  },

  // activity log plan update info
  ActivityLogPlanUpdationDetails: {
    status: '',
  },

  // setter functions
  setToastAction: (toastState) => set({ toastAction: toastState }),

  setSettingsTab: (tab) => set({ settingsTab: tab }),

  setEditInvoice: ({ type, data, id }) => set({ editInvoice: { type, data, id } }),

  setManagementDetails: (newDetails) =>
    set((state) => ({
      managementDetails: {
        ...state.managementDetails,
        ...newDetails,
      },
    })),

  setActivityLogPlanUpdationDetails: (newDetails) =>
    set((state) => ({
      ActivityLogPlanUpdationDetails: {
        ...state.ActivityLogPlanUpdationDetails,
        ...newDetails,
      },
    })),

  setIsPrint: (value) => set({ isPrint: value }),
  setIsListPrint: (value) => set({ isListPrint: value }),
}));

export default useStore;
