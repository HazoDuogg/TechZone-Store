import { useState } from 'react'
import PhanTrang from '../../components/PhanTrang'
import { Nut } from '../../components/GiaoDienCoBan'
import { ngayVN } from '../../lib/dinhDang'
import { useDebounce } from '../../hooks/useDebounce'
import { useTaiDuLieu } from '../../hooks/useTaiDuLieu'
import type { KetQuaSerialTrongKho } from '../../types'

type Props = {
  idSanPham: string
  daChon: string[]
  onDoi: (cacSerial: string[]) => void
}

export default function ChonSerialTrongKho({ idSanPham, daChon, onDoi }: Props) {
  const [tuKhoa, setTuKhoa] = useState('')
  const [trang, setTrang] = useState(1)
  const tuKhoaTre = useDebounce(tuKhoa.trim(), 300)
  const { duLieu: ketQua, loi } = useTaiDuLieu<KetQuaSerialTrongKho>(`/phieu-kho/san-pham/${idSanPham}/serial`, { query: tuKhoaTre || undefined, trang, soLuong: 50 })

  const bat = (soSerial: string) => onDoi(daChon.includes(soSerial) ? daChon.filter((s) => s !== soSerial) : [...daChon, soSerial])

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold">Serial đang trong kho{ketQua ? ` (${ketQua.tong})` : ''}</span>
        {daChon.length > 0 && (
          <Nut type="button" size="sm" variant="soft" onClick={() => onDoi([])}>
            Bỏ chọn {daChon.length} serial
          </Nut>
        )}
      </div>
      <input
        value={tuKhoa}
        onChange={(e) => {
          setTuKhoa(e.currentTarget.value)
          setTrang(1)
        }}
        placeholder="Tìm theo số serial"
        aria-label="Tìm số serial trong kho"
        className="h-10 w-full rounded-md bg-white px-3 text-[15px] focus:outline-2 focus:outline-brand"
      />
      {loi ? (
        <p className="text-sm font-semibold text-danger">{loi}</p>
      ) : !ketQua ? (
        <p className="text-sm text-muted">Đang tải...</p>
      ) : ketQua.duLieu.length === 0 ? (
        <p className="text-sm text-muted">{tuKhoaTre ? 'Không có serial nào khớp.' : 'Sản phẩm này không còn serial nào trong kho.'}</p>
      ) : (
        <ul className="max-h-56 divide-y divide-surface-2 overflow-y-auto rounded-md bg-white">
          {ketQua.duLieu.map((serial) => (
            <li key={serial.soSerial}>
              <label className="flex cursor-pointer items-center gap-3 px-3 py-2 hover:bg-surface">
                <input type="checkbox" checked={daChon.includes(serial.soSerial)} onChange={() => bat(serial.soSerial)} className="size-4 accent-brand" />
                <span className="font-mono text-sm">{serial.soSerial}</span>
                <span className="ml-auto text-sm text-muted">nhập {ngayVN(serial.ngayNhap)}</span>
              </label>
            </li>
          ))}
        </ul>
      )}
      {ketQua && ketQua.tongTrang > 1 && <PhanTrang trang={ketQua.trang} tongTrang={ketQua.tongTrang} tong={ketQua.tong} donVi="serial" onDoiTrang={setTrang} />}
      <p className="text-sm text-muted">Không chọn serial nào thì hệ thống lấy các chiếc nhập sớm nhất theo số lượng.</p>
    </div>
  )
}
