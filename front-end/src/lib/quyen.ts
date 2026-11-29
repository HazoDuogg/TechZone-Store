import { QUYEN_MAC_DINH } from '../constants'
import type { NguoiDung } from '../auth/auth'

export const coQuyen = (nguoiDung: NguoiDung | null, chucNang: string) => {
  if (nguoiDung?.vaiTro === 'admin') return true
  if (nguoiDung?.vaiTro !== 'nhan_vien' || !nguoiDung.viTri) return false
  return [nguoiDung.viTri, ...(nguoiDung.quyenThem ?? [])].some((viTri) => QUYEN_MAC_DINH[viTri].includes(chucNang))
}
