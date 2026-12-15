import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { TieuDeTrang } from '../../components/BoCuc'
import { NoiDungDonHang } from '../../components/HienThiDonHang'
import { Nhan, Nut, TrangTrong, HopThoai, TruongNhap } from '../../components/GiaoDienCoBan'
import OChonTimKiem from '../../components/OChonTimKiem'
import ChonDiaChi from '../../components/ChonDiaChi'
import api from '../../lib/api'
import { layThongBaoLoi } from '../../lib/thongBaoLoi'
import { useGocQuanLy } from '../../lib/gocQuanLy'
import { ngayVN } from '../../lib/dinhDang'
import { useDebounce } from '../../hooks/useDebounce'
import { useTaiDuLieu } from '../../hooks/useTaiDuLieu'
import { useGuiForm } from '../../hooks/useGuiForm'
import { useThongBao } from '../../store/thongBao'
import type { TrangThaiDon } from '../../constants'
import type { DonHangChiTiet } from '../../types'

const BUOC_TIEP: Partial<Record<TrangThaiDon, { trangThai: TrangThaiDon; nhan: string }>> = {
  cho_xac_nhan: { trangThai: 'da_xac_nhan', nhan: 'Xác nhận đơn' },
  da_xac_nhan: { trangThai: 'dang_giao', nhan: 'Bắt đầu giao hàng' },
  dang_giao: { trangThai: 'hoan_tat', nhan: 'Hoàn tất đơn' },
}

const CO_THE_HUY: TrangThaiDon[] = ['cho_xac_nhan', 'da_xac_nhan', 'dang_giao']
const CO_THE_SUA_GIAO_HANG: TrangThaiDon[] = ['cho_xac_nhan', 'da_xac_nhan']

type SerialTrongKho = { soSerial: string; ngayNhap: string }
type SerialCanDoi = { soSerial: string; idSanPham: number }

function HopThoaiDoiSerial({ ma, cu, onDong, onXong }: { ma: string; cu: SerialCanDoi; onDong: () => void; onXong: () => void }) {
  const { dangGui, loi, gui } = useGuiForm()
  const [soSerialMoi, setSoSerialMoi] = useState<string | null>(null)
  const [tuKhoa, setTuKhoa] = useState('')
  const tuKhoaTim = useDebounce(tuKhoa.trim(), 300)
  const { duLieu, loi: loiTai } = useTaiDuLieu<{ duLieu: SerialTrongKho[] }>(`/phieu-kho/san-pham/${cu.idSanPham}/serial`, { query: tuKhoaTim || undefined })

  const cacLuaChon = (duLieu?.duLieu ?? []).map((s) => ({ value: s.soSerial, label: s.soSerial, hint: `Nhập ngày ${ngayVN(s.ngayNhap)}` }))
  const daChonNgoaiKetQua = soSerialMoi && !cacLuaChon.some((luaChon) => luaChon.value === soSerialMoi) ? [{ value: soSerialMoi, label: soSerialMoi }] : []

  function doi(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    gui(() => api.patch(`/don-hang/quan-ly/${ma}/serial`, { soSerialCu: cu.soSerial, soSerialMoi, danhDauLoi: form.get('danhDauLoi') === 'on' }), onXong)
  }

  return (
    <HopThoai title={`Đổi serial ${cu.soSerial}`} onClose={onDong}>
      <form onSubmit={doi} className="flex min-h-96 flex-col gap-4">
        {(loi || loiTai) && <p className="text-sm font-semibold text-danger">{loi || loiTai}</p>}
        <OChonTimKiem
          label="Số serial mới"
          required
          options={[...daChonNgoaiKetQua, ...cacLuaChon]}
          value={soSerialMoi}
          onChange={setSoSerialMoi}
          onTim={setTuKhoa}
          placeholder="Gõ để tìm serial"
          emptyText="Không có serial còn trong kho"
          hint="Chỉ hiện các chiếc cùng sản phẩm và đang còn trong kho."
        />
        <label className="flex items-center gap-2 text-[15px]">
          <input type="checkbox" name="danhDauLoi" className="size-4 accent-brand" />
          Chiếc cũ bị lỗi hoặc không còn (không trả về kho)
        </label>
        <div className="mt-auto flex justify-end gap-2 pt-2">
          <Nut type="button" variant="soft" onClick={onDong}>
            Hủy
          </Nut>
          <Nut disabled={dangGui || !soSerialMoi}>{dangGui ? 'Đang đổi...' : 'Đổi serial'}</Nut>
        </div>
      </form>
    </HopThoai>
  )
}

function HopThoaiSuaGiaoHang({ don, onDong, onXong }: { don: DonHangChiTiet; onDong: () => void; onXong: () => void }) {
  const { dangGui, loi, gui } = useGuiForm()
  const [diaChiHopLe, setDiaChiHopLe] = useState(false)

  function luu(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    const duLieu = Object.fromEntries(new FormData(e.currentTarget))
    gui(() => api.patch(`/don-hang/quan-ly/${don.ma}/giao-hang`, duLieu), onXong)
  }

  return (
    <HopThoai title="Sửa thông tin giao hàng" onClose={onDong}>
      <form onSubmit={luu} className="space-y-4">
        {loi && <p className="text-sm font-semibold text-danger">{loi}</p>}
        <TruongNhap name="tenNguoiNhan" label="Tên người nhận" defaultValue={don.tenNguoiNhan} required autoFocus />
        <TruongNhap name="soDienThoai" label="Số điện thoại" defaultValue={don.soDienThoai} required inputMode="tel" />
        <ChonDiaChi diaChiBanDau={don.diaChi} onKiemTra={setDiaChiHopLe} />
        <div className="flex justify-end gap-2 pt-2">
          <Nut type="button" variant="soft" onClick={onDong}>
            Hủy
          </Nut>
          <Nut disabled={dangGui || !diaChiHopLe}>{dangGui ? 'Đang lưu...' : 'Lưu thay đổi'}</Nut>
        </div>
      </form>
    </HopThoai>
  )
}

function CacSerial({ don, onDoi }: { don: DonHangChiTiet; onDoi: (serial: SerialCanDoi) => void }) {
  const choPhepDoi = don.trangThai === 'da_xac_nhan'

  return (
    <section className="mt-6 rounded-xl bg-white p-5" aria-labelledby="serial">
      <h2 id="serial" className="font-bold">
        Số serial từng chiếc
      </h2>
      <p className="mt-1 text-sm text-muted">
        Serial được hệ thống chọn khi xác nhận đơn (chiếc nhập sớm nhất trước).{' '}
        {choPhepDoi ? 'Bấm Đổi nếu chiếc đó không còn hoặc lấy nhầm.' : 'Chỉ đổi được khi đơn đã xác nhận và chưa giao hàng.'}
      </p>
      <div className="mt-4 space-y-5">
        {don.cacDong.map((dong) => (
          <div key={dong.idSanPham}>
            <div className="mb-2 font-semibold">
              {dong.ten} <span className="font-normal text-muted">× {dong.soLuong}</span>
            </div>
            <ul className="flex flex-wrap gap-2">
              {dong.cacSerial.map((soSerial) => (
                <li key={soSerial} className="flex items-center gap-2 rounded-md bg-surface py-1 pr-1 pl-3 text-[15px]">
                  <span className="font-mono">{soSerial}</span>
                  {choPhepDoi && (
                    <Nut size="sm" variant="soft" onClick={() => onDoi({ soSerial, idSanPham: dong.idSanPham })}>
                      Đổi
                    </Nut>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function ChiTietDonHangNhanVien() {
  const { code } = useParams()
  const goc = useGocQuanLy()
  const hienThongBao = useThongBao((s) => s.hien)
  const { duLieu: don, loi: loiTai, taiLai } = useTaiDuLieu<DonHangChiTiet>(`/don-hang/quan-ly/${code}`)
  const [dangXacNhanHuy, setDangXacNhanHuy] = useState(false)
  const [serialDangDoi, setSerialDangDoi] = useState<SerialCanDoi | null>(null)
  const [dangSuaGiaoHang, setDangSuaGiaoHang] = useState(false)

  if (loiTai)
    return (
      <TrangTrong>
        {loiTai}.{' '}
        <Link to={`${goc}/don-hang`} className="font-semibold text-brand">
          Quay lại danh sách
        </Link>
      </TrangTrong>
    )
  if (!don) return <TrangTrong>Đang tải...</TrangTrong>

  const buocTiep = BUOC_TIEP[don.trangThai]

  async function chuyenTrangThai(trangThai: TrangThaiDon) {
    try {
      await api.patch(`/don-hang/quan-ly/${don!.ma}/trang-thai`, { trangThai })
      taiLai()
    } catch (err) {
      hienThongBao('Không chuyển được trạng thái', layThongBaoLoi(err))
    }
  }

  return (
    <>
      <Link to={`${goc}/don-hang`} className="text-sm font-semibold text-brand hover:underline">
        ← Danh sách đơn
      </Link>
      <TieuDeTrang
        title={`Đơn ${don.ma}`}
        desc={
          don.thanhToan?.phuongThuc === 'cod' && don.trangThai === 'cho_xac_nhan' ? 'Đơn thanh toán khi nhận hàng. Gọi xác nhận với khách trước khi chuyển trạng thái.' : undefined
        }
        action={
          <div className="flex flex-wrap gap-2">
            {CO_THE_SUA_GIAO_HANG.includes(don.trangThai) && (
              <Nut variant="soft" onClick={() => setDangSuaGiaoHang(true)}>
                Sửa thông tin giao hàng
              </Nut>
            )}
            {CO_THE_HUY.includes(don.trangThai) && (
              <Nut variant="danger" onClick={() => setDangXacNhanHuy(true)}>
                Hủy đơn
              </Nut>
            )}
            {buocTiep && <Nut onClick={() => chuyenTrangThai(buocTiep.trangThai)}>{buocTiep.nhan}</Nut>}
          </div>
        }
      />
      <NoiDungDonHang don={don} nhanVien />
      {don.cacDong.some((dong) => dong.cacSerial.length > 0) && <CacSerial don={don} onDoi={setSerialDangDoi} />}
      {don.trangThai === 'cho_xac_nhan' && <p className="mt-4 text-sm text-muted">Serial sẽ được gán và tồn kho sẽ giảm khi bạn xác nhận đơn.</p>}
      {don.trangThai === 'da_huy' && <Nhan tone="red">Các serial của đơn này đã được trả về kho.</Nhan>}

      {dangSuaGiaoHang && (
        <HopThoaiSuaGiaoHang
          don={don}
          onDong={() => setDangSuaGiaoHang(false)}
          onXong={() => {
            setDangSuaGiaoHang(false)
            taiLai()
          }}
        />
      )}

      {serialDangDoi && (
        <HopThoaiDoiSerial
          ma={don.ma}
          cu={serialDangDoi}
          onDong={() => setSerialDangDoi(null)}
          onXong={() => {
            setSerialDangDoi(null)
            taiLai()
          }}
        />
      )}

      {dangXacNhanHuy && (
        <HopThoai title="Hủy đơn hàng" onClose={() => setDangXacNhanHuy(false)}>
          <p>
            Bạn chắc chắn muốn hủy đơn <b>{don.ma}</b> của {don.tenNguoiNhan}?{don.trangThai !== 'cho_xac_nhan' && ' Các serial đã gán sẽ được trả về kho.'}
          </p>
          <div className="mt-6 flex justify-end gap-2">
            <Nut variant="soft" onClick={() => setDangXacNhanHuy(false)}>
              Giữ đơn
            </Nut>
            <Nut
              variant="danger"
              onClick={() => {
                setDangXacNhanHuy(false)
                chuyenTrangThai('da_huy')
              }}
            >
              Hủy đơn
            </Nut>
          </div>
        </HopThoai>
      )}
    </>
  )
}
