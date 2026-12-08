import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Nut, NutLienKet, OChon, TrangTrong, TruongNhap, NhanTrangThai, ThanhTab } from '../../components/GiaoDienCoBan'
import PhanTrang from '../../components/PhanTrang'
import api from '../../lib/api'
import { ngayGioVN, tienVND } from '../../lib/dinhDang'
import { useAuthStore } from '../../auth/auth'
import { useGuiForm } from '../../hooks/useGuiForm'
import { useTaiDuLieu } from '../../hooks/useTaiDuLieu'
import { CAC_TRANG_THAI_DON, NHAN_TRANG_THAI_DON } from '../../constants'
import type { DonHangChiTiet, DonHangCuaToi, KetQuaPhanTrang } from '../../types'

const CAC_TAB = ['Lịch sử đơn hàng', 'Tra cứu đơn hàng'] as const

type TrangThaiTrang = { cacDon?: DonHangCuaToi[] } | null

const LOP_DONG_DON = 'flex w-full flex-wrap items-center justify-between gap-3 rounded-lg bg-surface p-5 text-left transition-colors hover:bg-surface-2'

function TomTatDon({ don }: { don: DonHangCuaToi }) {
  return (
    <>
      <div className="min-w-0">
        <div className="font-bold">{don.ma}</div>
        <div className="truncate text-sm text-muted">
          {ngayGioVN(don.ngayDat)} · {don.tenSanPhamDau}
          {don.soDong > 1 && ` và ${don.soDong - 1} sản phẩm khác`}
        </div>
      </div>
      <div className="flex items-center gap-4">
        <NhanTrangThai status={NHAN_TRANG_THAI_DON[don.trangThai]} />
        <span className="font-bold text-brand">{tienVND(don.tongTien)}</span>
      </div>
    </>
  )
}

function LichSuDon() {
  const laKhachHang = useAuthStore((s) => s.user?.vaiTro === 'khach_hang')
  const [trangThai, setTrangThai] = useState('')
  const [trang, setTrang] = useState(1)
  const { duLieu: ketQua, loi } = useTaiDuLieu<KetQuaPhanTrang<DonHangCuaToi>>(laKhachHang ? '/don-hang/cua-toi' : null, {
    trangThai: trangThai || undefined,
    trang,
    soLuong: 10,
  })

  if (!laKhachHang)
    return (
      <div className="mt-6">
        <TrangTrong>
          Lịch sử đơn hàng chỉ dành cho tài khoản khách hàng.{' '}
          <Link to="/dang-nhap" className="font-semibold text-brand">
            Đăng nhập
          </Link>{' '}
          hoặc dùng Tra cứu đơn hàng.
        </TrangTrong>
      </div>
    )

  return (
    <div className="mt-6">
      <OChon
        aria-label="Lọc theo trạng thái đơn"
        value={trangThai}
        onChange={(e) => {
          setTrangThai(e.currentTarget.value)
          setTrang(1)
        }}
        className="mb-4 w-35"
      >
        <option value="">Trạng thái</option>
        {CAC_TRANG_THAI_DON.map((tt) => (
          <option key={tt} value={tt}>
            {NHAN_TRANG_THAI_DON[tt]}
          </option>
        ))}
      </OChon>

      {loi ? (
        <p className="font-semibold text-danger">{loi}</p>
      ) : !ketQua ? (
        <TrangTrong>Đang tải...</TrangTrong>
      ) : ketQua.duLieu.length === 0 ? (
        <TrangTrong>
          {trangThai ? 'Không có đơn nào ở trạng thái này.' : 'Bạn chưa có đơn hàng nào.'}
          <br />
          {!trangThai && (
            <NutLienKet to="/san-pham" variant="soft" size="sm" className="ml-2">
              Mua sắm ngay
            </NutLienKet>
          )}
        </TrangTrong>
      ) : (
        <>
          <ul className="space-y-3">
            {ketQua.duLieu.map((don) => (
              <li key={don.ma}>
                <Link to={`/don-hang/${don.ma}`} className={LOP_DONG_DON}>
                  <TomTatDon don={don} />
                </Link>
              </li>
            ))}
          </ul>
          <PhanTrang trang={ketQua.trang} tongTrang={ketQua.tongTrang} tong={ketQua.tong} donVi="đơn hàng" onDoiTrang={setTrang} />
        </>
      )}
    </div>
  )
}

function TraCuuDon() {
  const chuyenTrang = useNavigate()
  const cacDon = (useLocation().state as TrangThaiTrang)?.cacDon
  const { dangGui, loi, datLoi, gui } = useGuiForm()

  function xemDon(ma: string) {
    let don: DonHangChiTiet
    gui(
      () => api.post<DonHangChiTiet>('/don-hang/tra-cuu', { ma }).then((res) => (don = res.data)),
      () => chuyenTrang(`/don-hang/${don.ma}`, { state: { traCuu: { don } } }),
    )
  }

  function traCuu(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const ma = String(form.get('ma')).trim()
    const soDienThoai = String(form.get('soDienThoai')).trim()
    if (ma) return xemDon(ma)
    if (!soDienThoai) return datLoi('Hãy nhập mã đơn hàng hoặc số điện thoại')

    chuyenTrang('.', { replace: true, state: null })
    let ketQua: DonHangCuaToi[]
    gui(
      () => api.post<DonHangCuaToi[]>('/don-hang/tra-cuu/so-dien-thoai', { soDienThoai }).then((res) => (ketQua = res.data)),
      () => chuyenTrang('.', { replace: true, state: { cacDon: ketQua } }),
    )
  }

  return (
    <div className="mt-6">
      <form onSubmit={traCuu} className="max-w-lg space-y-4 rounded-xl bg-surface p-6">
        <p className="text-muted">Nhập mã đơn hàng. Nếu quên mã, nhập số điện thoại đã đặt để xem tất cả đơn của số đó.</p>
        {loi && <p className="text-sm font-semibold text-danger">{loi}</p>}
        <TruongNhap name="ma" label="Mã đơn hàng" placeholder="TZ1A2B3C4D" />
        <TruongNhap name="soDienThoai" label="Số điện thoại" placeholder="0901234567" inputMode="tel" />
        <Nut size="lg" className="w-full" disabled={dangGui}>
          {dangGui ? 'Đang tra cứu...' : 'Tra cứu'}
        </Nut>
      </form>

      {cacDon && (
        <ul className="mt-6 space-y-3">
          {cacDon.map((don) => (
            <li key={don.ma}>
              <button type="button" disabled={dangGui} onClick={() => xemDon(don.ma)} className={LOP_DONG_DON}>
                <TomTatDon don={don} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function DonHang() {
  const laKhachHang = useAuthStore((s) => s.user?.vaiTro === 'khach_hang')
  const daTraCuu = Boolean((useLocation().state as TrangThaiTrang)?.cacDon)
  const [tab, setTab] = useState<(typeof CAC_TAB)[number]>(laKhachHang && !daTraCuu ? 'Lịch sử đơn hàng' : 'Tra cứu đơn hàng')

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Đơn hàng</h1>
      <div className="mt-6">
        <ThanhTab value={tab} onChange={setTab} items={CAC_TAB} />
      </div>
      {tab === 'Tra cứu đơn hàng' ? <TraCuuDon /> : <LichSuDon />}
    </div>
  )
}
