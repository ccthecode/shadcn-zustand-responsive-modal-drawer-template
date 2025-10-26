import { create } from "zustand";

type ModalState = {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  setIsOpen: (value: boolean) => void;
};

const useModaltore = create<ModalState>((set) => ({
  isOpen: false,
  onOpen: () => set({ isOpen: true }),
  onClose: () => set({ isOpen: false }),
  setIsOpen: (value) => set({ isOpen: value })
}));

export default useModaltore;