import { create } from 'zustand';

const useStore = create((set) => ({
  show: {
    isVisible: false,
    type: '',
  },
  isMobile: false,

  toastAction: {
    isVisible: false,
    message: '',
    type: '',
  },
  setToastAction: (state) => set({ toastAction: state }),

  setShow: (state) => set({ show: state }),
  setIsMobile: (state) => set({ isMobile: state }),
}));

export default useStore;
