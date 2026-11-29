import { useState } from 'react'
import { HopThoai, Nut } from '../../components/GiaoDienCoBan'
import api from '../../lib/api'
import { useGuiForm } from '../../hooks/useGuiForm'
import { CAC_VI_TRI, CHUC_NANG_RIENG, NHAN_VI_TRI, type ViTri } from '../../constants'
import type { NhanVien } from '../../types'

export default function HopThoaiPhanQuyen({ nhanVien, onDong, onXong }: { nhanVien: NhanVien; onDong: () => void; onXong: () => void }) {
  const [daChon, setDaChon] = useState<ViTri[]>(nhanVien.quyenThem)
  const { dangGui, loi, gui } = useGuiForm()
  const cacViTriKhac = CAC_VI_TRI.filter((viTri) => viTri !== nhanVien.viTri)
  const khongDoi = daChon.length === nhanVien.quyenThem.length && daChon.every((viTri) => nhanVien.quyenThem.includes(viTri))

  const bat = (viTri: ViTri) => setDaChon((truoc) => (truoc.includes(viTri) ? truoc.filter((v) => v !== viTri) : [...truoc, viTri]))

  function luu(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    gui(() => api.patch(`/nhan-vien/${nhanVien.id}/quyen`, { quyenThem: daChon }), onXong)
  }

  return (
    <HopThoai title={`Phân quyền cho ${nhanVien.hoTen}`} onClose={onDong}>
      <form onSubmit={luu} className="space-y-4">
        {loi && <p className="text-sm font-semibold text-danger">{loi}</p>}
        <p className="text-[15px]">
          Vị trí chính: <b>{NHAN_VI_TRI[nhanVien.viTri]}</b>. Có thể cho nhân viên làm thêm việc của vị trí khác, ví dụ thay người nghỉ.
        </p>
        <fieldset className="space-y-2">
          <legend className="mb-1 text-sm font-semibold">Làm thêm việc của</legend>
          {cacViTriKhac.map((viTri) => (
            <label key={viTri} className="flex items-start gap-3 rounded-lg bg-surface p-3">
              <input type="checkbox" checked={daChon.includes(viTri)} onChange={() => bat(viTri)} className="mt-1 size-5 accent-brand" />
              <span>
                <span className="block font-semibold">{NHAN_VI_TRI[viTri]}</span>
                <span className="block text-sm text-muted">Dùng được: {CHUC_NANG_RIENG[viTri].join(', ')}</span>
              </span>
            </label>
          ))}
        </fieldset>
        <p className="text-sm text-muted">
          Quyền có hiệu lực ngay, nhân viên chỉ cần mở lại trang. Chỉ gỡ được khi nhân viên không còn việc dở thuộc quyền đó (đơn đang xử lý, phiếu bảo hành chưa xong).
        </p>
        <div className="flex justify-end gap-2 pt-2">
          <Nut type="button" variant="soft" onClick={onDong}>
            Hủy
          </Nut>
          <Nut disabled={dangGui || khongDoi}>{dangGui ? 'Đang lưu...' : 'Lưu phân quyền'}</Nut>
        </div>
      </form>
    </HopThoai>
  )
}
