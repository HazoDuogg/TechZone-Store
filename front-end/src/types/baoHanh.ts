import type { HuongXuLyBaoHanh, TrangThaiBaoHanh } from '../constants'

export type PhieuBaoHanhKhach = {
  id: number
  ma: string
  soSerial: string
  tenSanPham: string
  moTaLoi: string
  trangThai: TrangThaiBaoHanh
  ketQua: string | null
  huongXuLy: HuongXuLyBaoHanh | null
  ngayTiepNhan: string
  ngayHenTra: string | null
  ngayHoanThanh: string | null
}

export type PhieuBaoHanh = PhieuBaoHanhKhach & {
  maDon: string | null
  tenNguoiNhan: string | null
  soDienThoai: string | null
  nhaSanXuat: string | null
  nsxSoDienThoai: string | null
  nsxEmail: string | null
  tonKhoCungLoai: number
  nhanVien: string | null
}

export type SerialBaoHanh = {
  soSerial: string
  tenSanPham: string
  maDon: string | null
  tenNguoiNhan: string | null
  soDienThoai: string | null
  ngayMua: string | null
  hanBaoHanh: string | null
  duDieuKien: boolean
  lyDo: string | null
}

export type KetQuaTraCuuBaoHanh = { cacSerial: SerialBaoHanh[] }
