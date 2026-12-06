import { useState } from 'react'
import { Nut, TruongNhap, HopThoai, TrangTrong } from '../../components/GiaoDienCoBan'
import api from '../../lib/api'
import { layThongBaoLoi } from '../../lib/thongBaoLoi'
import { useTaiDuLieu } from '../../hooks/useTaiDuLieu'
import { useGuiForm } from '../../hooks/useGuiForm'
import { useThongBao } from '../../store/thongBao'
import { xacNhan } from '../../store/xacNhan'
import type { NhaSanXuat } from '../../types'

export default function TabNhaSanXuat() {
  const { duLieu: cacNhaSanXuat = [], dangTai, loi: loiTai, taiLai } = useTaiDuLieu<NhaSanXuat[]>('/nha-san-xuat')
  const { dangGui, loi, xoaLoi, gui } = useGuiForm()
  const [dangSua, setDangSua] = useState<NhaSanXuat | 'moi' | null>(null)
  const hienThongBao = useThongBao((s) => s.hien)
  const nhaSanXuatDangSua = dangSua && dangSua !== 'moi' ? dangSua : undefined

  const moForm = (nhaSanXuat: NhaSanXuat | 'moi') => {
    xoaLoi()
    setDangSua(nhaSanXuat)
  }

  function luu(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const duLieu = { ten: String(form.get('ten')), soDienThoai: String(form.get('soDienThoai')), email: String(form.get('email')) }
    gui(
      () => (nhaSanXuatDangSua ? api.patch(`/nha-san-xuat/${nhaSanXuatDangSua.id}`, duLieu) : api.post('/nha-san-xuat', duLieu)),
      () => {
        setDangSua(null)
        taiLai()
      },
    )
  }

  async function xoa(nhaSanXuat: NhaSanXuat) {
    if (!(await xacNhan({ tieuDe: `Xóa nhà sản xuất ${nhaSanXuat.ten}?`, nhanXacNhan: 'Xóa nhà sản xuất', nguyHiem: true }))) return
    try {
      await api.delete(`/nha-san-xuat/${nhaSanXuat.id}`)
      taiLai()
    } catch (err) {
      hienThongBao('Không xóa được nhà sản xuất', layThongBaoLoi(err))
    }
  }

  return (
    <div className="max-w-xl">
      <div className="mb-4 flex justify-end">
        <Nut onClick={() => moForm('moi')}>Thêm nhà sản xuất</Nut>
      </div>

      {dangTai ? (
        <TrangTrong>Đang tải...</TrangTrong>
      ) : loiTai ? (
        <p className="font-semibold text-danger">{loiTai}</p>
      ) : cacNhaSanXuat.length === 0 ? (
        <TrangTrong>Chưa có nhà sản xuất nào.</TrangTrong>
      ) : (
        <ul className="space-y-2">
          {cacNhaSanXuat.map((nhaSanXuat) => (
            <li key={nhaSanXuat.id} className="flex items-center justify-between gap-3 rounded-lg bg-white p-3">
              <span className="min-w-0">
                <span className="block font-semibold">
                  {nhaSanXuat.ten} <span className="font-normal text-muted">· {nhaSanXuat.soSanPham} sản phẩm</span>
                </span>
                <span className="block truncate text-sm text-muted">
                  {[nhaSanXuat.soDienThoai, nhaSanXuat.email].filter(Boolean).join(' · ') || 'Chưa có thông tin liên hệ bảo hành'}
                </span>
              </span>
              <span className="flex gap-1">
                <Nut size="sm" variant="soft" onClick={() => moForm(nhaSanXuat)}>
                  Sửa
                </Nut>
                <Nut size="sm" variant="danger" onClick={() => xoa(nhaSanXuat)}>
                  Xóa
                </Nut>
              </span>
            </li>
          ))}
        </ul>
      )}

      {dangSua && (
        <HopThoai title={nhaSanXuatDangSua ? `Sửa nhà sản xuất ${nhaSanXuatDangSua.ten}` : 'Thêm nhà sản xuất'} onClose={() => setDangSua(null)}>
          <form onSubmit={luu} className="space-y-4">
            {loi && <p className="text-sm font-semibold text-danger">{loi}</p>}
            <TruongNhap name="ten" label="Tên nhà sản xuất" required defaultValue={nhaSanXuatDangSua?.ten} />
            <TruongNhap name="soDienThoai" label="Số điện thoại bảo hành (không bắt buộc)" inputMode="tel" defaultValue={nhaSanXuatDangSua?.soDienThoai ?? ''} />
            <TruongNhap name="email" label="Email bảo hành (không bắt buộc)" type="email" defaultValue={nhaSanXuatDangSua?.email ?? ''} />
            <div className="flex justify-end gap-2 pt-2">
              <Nut type="button" variant="soft" onClick={() => setDangSua(null)}>
                Hủy
              </Nut>
              <Nut disabled={dangGui}>{dangGui ? 'Đang lưu...' : 'Lưu'}</Nut>
            </div>
          </form>
        </HopThoai>
      )}
    </div>
  )
}
