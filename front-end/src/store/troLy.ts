import { create } from 'zustand'

export type TinNhanTroLy = {
  vaiTro: 'nguoi_dung' | 'tro_ly'
  noiDung: string
  loi?: boolean
}

type ChatState = {
  open: boolean
  cacTinNhan: TinNhanTroLy[]
  dangTraLoi: boolean
  show: () => void
  hide: () => void
  themTinNhan: (tinNhan: TinNhanTroLy) => void
  datDangTraLoi: (dangTraLoi: boolean) => void
  lamMoi: () => void
}

export const useTroLy = create<ChatState>((set) => ({
  open: false,
  cacTinNhan: [],
  dangTraLoi: false,
  show: () => set({ open: true }),
  hide: () => set({ open: false }),
  themTinNhan: (tinNhan) => set((s) => ({ cacTinNhan: [...s.cacTinNhan, tinNhan] })),
  datDangTraLoi: (dangTraLoi) => set({ dangTraLoi }),
  lamMoi: () => set({ cacTinNhan: [], dangTraLoi: false }),
}))
