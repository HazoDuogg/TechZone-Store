import { useState } from 'react'
import { TruongNhap } from './GiaoDienCoBan'
import { useDebounce } from '../hooks/useDebounce'
import { useTaiDuLieu } from '../hooks/useTaiDuLieu'

type Props = {
  tinhThanh: string | null
  phuongXa: string | null
  giaTriBanDau: string
}

export default function OGoiYDiaChi({ tinhThanh, phuongXa, giaTriBanDau }: Props) {
  const [giaTri, setGiaTri] = useState(giaTriBanDau)
  const [daBam, setDaBam] = useState(false)
  const [mo, setMo] = useState(false)
  const tuKhoa = useDebounce(giaTri.trim(), 250)
  const canTim = daBam && tinhThanh && phuongXa && tuKhoa.length >= 5
  const { duLieu, dangTai } = useTaiDuLieu<{ timThay: boolean; goiY: string[] }>(canTim ? '/tra-cuu-dia-chi/goi-y' : null, { tuKhoa, tinhThanh, phuongXa })
  const cacGoiY = canTim ? (duLieu?.goiY ?? []) : []
  const khongTimThay = canTim && !dangTai && tuKhoa === giaTri.trim() && duLieu?.timThay === false

  return (
    <div className="relative sm:col-span-2">
      <TruongNhap
        name="diaChiChiTiet"
        label="Địa chỉ chi tiết"
        required
        maxLength={150}
        placeholder="Số nhà, tên đường (hoặc thôn, xóm, ấp)"
        autoComplete="off"
        value={giaTri}
        onFocus={() => {
          setDaBam(true)
          setMo(true)
        }}
        onChange={(e) => {
          setGiaTri(e.currentTarget.value)
          setMo(true)
        }}
        onBlur={() => setMo(false)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setMo(false)
        }}
      />
      {mo && cacGoiY.length > 0 && (
        <ul className="absolute z-20 mt-1 w-full rounded-lg border border-surface-2 bg-white p-1 shadow-lg">
          {cacGoiY.map((ten) => (
            <li key={ten}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  setGiaTri(ten)
                  setMo(false)
                }}
                className="w-full cursor-pointer rounded-md px-3 py-2 text-left text-[15px] hover:bg-brand-soft focus:bg-brand-soft"
              >
                {ten}
              </button>
            </li>
          ))}
        </ul>
      )}
      {!mo && khongTimThay && (
        <p role="status" className="mt-1 text-sm text-muted">
          Chưa tìm thấy địa chỉ này trên bản đồ. Vui lòng kiểm tra lại, nếu đúng bạn vẫn đặt hàng được.
        </p>
      )}
    </div>
  )
}
