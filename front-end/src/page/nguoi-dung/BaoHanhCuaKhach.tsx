import { useState } from 'react'
import { Link } from 'react-router-dom'
import { NhanTrangThai, Nut, ThanhTab, TrangTrong, TruongNhap } from '../../components/GiaoDienCoBan'
import PhanTrang from '../../components/PhanTrang'
import api from '../../lib/api'
import { homNayISO, ngayVN } from '../../lib/dinhDang'
import { cx } from '../../lib/lopCss'
import { useAuthStore } from '../../auth/auth'
import { useGuiForm } from '../../hooks/useGuiForm'
import { useTaiDuLieu } from '../../hooks/useTaiDuLieu'
import { NHAN_HUONG_XU_LY, NHAN_TRANG_THAI_BAO_HANH, quaHenTra } from '../../constants'
import type { KetQuaPhanTrang, PhieuBaoHanhKhach } from '../../types'

const CAC_TAB = ['Phiếu của tôi', 'Tra cứu phiếu'] as const

function TienDo({ phieu }: { phieu: PhieuBaoHanhKhach }) {
  const tuChoi = phieu.trangThai === 'tu_choi'
  const daXong = tuChoi || phieu.trangThai === 'hoan_tat'
  const cacBuoc = [
    { nhan: 'Tiếp nhận', ngay: ngayVN(phieu.ngayTiepNhan), daQua: true },
    { nhan: 'Đang xử lý', ngay: '', daQua: phieu.trangThai !== 'tiep_nhan' },
    { nhan: tuChoi ? 'Từ chối' : 'Hoàn tất', ngay: phieu.ngayHoanThanh ? ngayVN(phieu.ngayHoanThanh) : '', daQua: daXong },
  ]
  return (
    <ol className="mt-4 grid grid-cols-3 gap-2">
      {cacBuoc.map((buoc) => (
        <li key={buoc.nhan} className={cx('border-t-4 pt-2', !buoc.daQua ? 'border-surface-2 text-muted' : tuChoi ? 'border-danger' : 'border-brand')}>
          <span className="block text-sm font-semibold">{buoc.nhan}</span>
          <span className="block text-sm text-muted">{buoc.ngay}</span>
        </li>
      ))}
    </ol>
  )
}

function ThePhieu({ phieu }: { phieu: PhieuBaoHanhKhach }) {
  const treHen = quaHenTra(phieu, homNayISO())
  const dangMo = phieu.trangThai === 'tiep_nhan' || phieu.trangThai === 'dang_xu_ly'
  return (
    <article className="rounded-lg bg-surface p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="font-bold">
            {phieu.ma} · {phieu.tenSanPham}
          </h2>
          <p className="font-mono text-sm text-muted">{phieu.soSerial}</p>
        </div>
        <NhanTrangThai status={NHAN_TRANG_THAI_BAO_HANH[phieu.trangThai]} />
      </div>
      <TienDo phieu={phieu} />
      {dangMo && phieu.ngayHenTra && (
        <p className={cx('mt-4 font-semibold', treHen && 'text-danger')}>
          Ngày hẹn trả: {ngayVN(phieu.ngayHenTra)}
          {treHen && ' (đã quá hẹn, vui lòng liên hệ cửa hàng)'}
        </p>
      )}
      {phieu.trangThai === 'hoan_tat' && <p className="mt-4 font-semibold">Đã xử lý xong, mời bạn đến cửa hàng nhận sản phẩm.</p>}
      <dl className="mt-3 space-y-1 text-[15px] text-muted">
        <div>Tình trạng đã báo: {phieu.moTaLoi}</div>
        {phieu.huongXuLy && <div>Hướng xử lý: {NHAN_HUONG_XU_LY[phieu.huongXuLy]}</div>}
        {phieu.ketQua && <div>Ghi chú từ cửa hàng: {phieu.ketQua}</div>}
      </dl>
    </article>
  )
}

function PhieuCuaToi() {
  const laKhachHang = useAuthStore((s) => s.user?.vaiTro === 'khach_hang')
  const [trang, setTrang] = useState(1)
  const { duLieu: ketQua, loi } = useTaiDuLieu<KetQuaPhanTrang<PhieuBaoHanhKhach>>(laKhachHang ? '/bao-hanh/cua-toi' : null, { trang, soLuong: 10 })

  if (!laKhachHang)
    return (
      <TrangTrong>
        Danh sách phiếu chỉ dành cho tài khoản khách hàng.{' '}
        <Link to="/dang-nhap" className="font-semibold text-brand">
          Đăng nhập
        </Link>{' '}
        hoặc dùng Tra cứu phiếu.
      </TrangTrong>
    )
  if (loi) return <p className="font-semibold text-danger">{loi}</p>
  if (!ketQua) return <TrangTrong>Đang tải...</TrangTrong>
  if (ketQua.duLieu.length === 0) return <TrangTrong>Bạn chưa có phiếu bảo hành nào.</TrangTrong>

  return (
    <>
      <div className="space-y-3">
        {ketQua.duLieu.map((phieu) => (
          <ThePhieu key={phieu.id} phieu={phieu} />
        ))}
      </div>
      <PhanTrang trang={ketQua.trang} tongTrang={ketQua.tongTrang} tong={ketQua.tong} donVi="phiếu" onDoiTrang={setTrang} />
    </>
  )
}

function TraCuuPhieu() {
  const [cacPhieu, setCacPhieu] = useState<PhieuBaoHanhKhach[]>([])
  const { dangGui, loi, datLoi, gui } = useGuiForm()

  function traCuu(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const ma = String(form.get('ma')).trim()
    const soDienThoai = String(form.get('soDienThoai')).trim()
    setCacPhieu([])
    if (!ma && !soDienThoai) return datLoi('Hãy nhập mã phiếu bảo hành hoặc số điện thoại')

    gui(
      () => api.post<PhieuBaoHanhKhach[]>('/bao-hanh/theo-doi', { ma: ma || undefined, soDienThoai: ma ? undefined : soDienThoai }).then((res) => setCacPhieu(res.data)),
      () => {},
    )
  }

  return (
    <>
      <form onSubmit={traCuu} className="max-w-lg space-y-4 rounded-xl bg-surface p-6">
        <p className="text-muted">Nhập mã phiếu được cấp khi gửi bảo hành. Nếu quên mã, nhập số điện thoại đã đặt hàng để xem tất cả phiếu của số đó.</p>
        {loi && <p className="text-sm font-semibold text-danger">{loi}</p>}
        <TruongNhap name="ma" label="Mã phiếu bảo hành" placeholder="BH-0001" />
        <TruongNhap name="soDienThoai" label="Số điện thoại" placeholder="0901234567" inputMode="tel" />
        <Nut size="lg" className="w-full" disabled={dangGui}>
          {dangGui ? 'Đang tra cứu...' : 'Tra cứu'}
        </Nut>
      </form>
      {cacPhieu.length > 0 && (
        <div className="rise mt-4 space-y-3">
          {cacPhieu.map((phieu) => (
            <ThePhieu key={phieu.id} phieu={phieu} />
          ))}
        </div>
      )}
    </>
  )
}

export default function BaoHanhCuaKhach() {
  const laKhachHang = useAuthStore((s) => s.user?.vaiTro === 'khach_hang')
  const [tab, setTab] = useState<(typeof CAC_TAB)[number]>(laKhachHang ? 'Phiếu của tôi' : 'Tra cứu phiếu')

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Bảo hành</h1>
      <div className="my-6">
        <ThanhTab value={tab} onChange={setTab} items={CAC_TAB} />
      </div>
      {tab === 'Tra cứu phiếu' ? <TraCuuPhieu /> : <PhieuCuaToi />}
    </div>
  )
}
