import { create } from 'zustand';
import { AddTenantDetailsData } from '../components/tenant/data';

const useStore = create((set) => ({
  toastAction: {
    isVisible: false,
    message: '',
    type: '',
  },

  managementDetails: {
    active: '',
  },

  KycDocumentUploads: {
    documentData: AddTenantDetailsData,
    confirmation: false,
    kycDocumentIds: [],
    isLoading: false,
  },

  ActivityLogPlanUpdationDetails: {
    status: '',
  },

  tenantDetailTab: 'basic-details',

  docUrl: '',
  kycStatus: '',
  setDocUrl: (state) => set({ docUrl: state }),
  setKycStatus: (state) => set({ kycStatus: state }),

  setKycDocumentUploads: (newDetails) =>
    set((state) => ({
      KycDocumentUploads: {
        ...state.KycDocumentUploads,
        ...newDetails,
      },
    })),

  setToastAction: (state) => set({ toastAction: state }),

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
  setTenantDetailTab: (state) => set({ tenantDetailTab: state }),
}));

export default useStore;
