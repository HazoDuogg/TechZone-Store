import { useEffect } from 'react'
import { useAuthStore, type NguoiDung } from '../auth/auth'
import { useTaiDuLieu } from './useTaiDuLieu'

export function useDongBoNguoiDung() {
  const laNhanVien = useAuthStore((s) => s.user?.vaiTro === 'nhan_vien')
  const capNhatNguoiDung = useAuthStore((s) => s.capNhatNguoiDung)
  const { duLieu, taiLai } = useTaiDuLieu<NguoiDung>(laNhanVien ? '/auth/toi' : null)

  useEffect(() => {
    if (duLieu) capNhatNguoiDung({ hoTen: duLieu.hoTen, soDienThoai: duLieu.soDienThoai, viTri: duLieu.viTri, quyenThem: duLieu.quyenThem })
  }, [duLieu, capNhatNguoiDung])

  useEffect(() => {
    window.addEventListener('focus', taiLai)
    return () => window.removeEventListener('focus', taiLai)
  }, [taiLai])
}
