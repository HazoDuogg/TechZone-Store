import { create } from 'zustand'

export type YeuCauXacNhan = {
  tieuDe: string
  noiDung?: string
  nhanXacNhan?: string
  nguyHiem?: boolean
}

type XacNhanState = {
  yeuCau: YeuCauXacNhan | null
  traLoi: ((dongY: boolean) => void) | null
  hoi: (yeuCau: YeuCauXacNhan) => Promise<boolean>
  chot: (dongY: boolean) => void
}

export const useXacNhan = create<XacNhanState>((set, get) => ({
  yeuCau: null,
  traLoi: null,
  hoi: (yeuCau) => {
    get().traLoi?.(false)
    return new Promise<boolean>((resolve) => set({ yeuCau, traLoi: resolve }))
  },
  chot: (dongY) => {
    get().traLoi?.(dongY)
    set({ yeuCau: null, traLoi: null })
  },
}))

export const xacNhan = (yeuCau: YeuCauXacNhan) => useXacNhan.getState().hoi(yeuCau)
