/* eslint-disable implicit-arrow-linebreak */
import { create } from 'zustand';

const useStore = create((set) => ({
  details: {
    title1: '',
    title2: '',
    count: 0,
    active: '',
  },

  toastAction: {
    isVisible: false,
    message: '',
    type: '',
  },

  // Vendor Operations
  vendorLotSection: {
    lotId: '',
    type: 'new',
  },

  vendorCarrierPlanSection: {
    type: 'incoming',
  },

  vendorDidPlanSection: { type: 'did' },
  vendorCarrierGroupSection: {
    totalmrc: '',
  },

  vendorBatchSection: { batchLotMrc: '' },
  selectedVirtualNumberIds: [],
  virtualNumbers: {
    data: [],
    meta: {},
    normalizedData: [],
  },
  orderDetails: {},

  companyProfile: {},

  setCompanyProfile: (state) => set({ companyProfile: state }),

  setSelectedVirtualNumberIds: (state) => set({ selectedVirtualNumberIds: state }),
  setVirtualNumbers: (state) => set({ virtualNumbers: state }),
  setOrderDetails: (state) => set({ orderDetails: state }),

  setDetails: (newDetails) =>
    set((state) => ({
      details: {
        ...state.details,
        ...newDetails,
      },
    })),

  updateCount: (newCount) =>
    set((state) => ({
      details: {
        ...state.details,
        count: newCount,
      },
    })),

  setToastAction: (state) => set({ toastAction: state }),

  // Vendor Operations
  setVendorLotId: (newId) =>
    set((state) => ({
      vendorLotSection: {
        ...state.vendorLotSection,
        lotId: newId,
      },
    })),

  setVendorLotType: (newType) =>
    set((state) => ({
      vendorLotSection: {
        ...state.vendorLotSection,
        type: newType,
      },
    })),

  setVendorCarrierPlanType: (newType) =>
    set((state) => ({
      vendorCarrierPlanSection: {
        ...state.vendorCarrierPlanSection,
        type: newType,
      },
    })),

  setVendorDidPlanType: (newType) =>
    set((state) => ({
      vendorDidPlanSection: {
        ...state.vendorDidPlanSection,
        type: newType,
      },
    })),

  setVendorTotalmrcData: (newMrc) =>
    set((state) => ({
      vendorCarrierGroupSection: {
        ...state.vendorCarrierGroupSection,
        totalmrc: newMrc,
      },
    })),

  setBatchLotMrc: (newType) =>
    set((state) => ({
      vendorBatchSection: {
        ...state.vendorBatchSection,
        batchLotMrc: newType,
      },
    })),
}));

export default useStore;
