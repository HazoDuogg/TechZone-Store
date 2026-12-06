import { useState } from 'react'
import OChonTimKiem from './OChonTimKiem'
import { TruongNhap } from './GiaoDienCoBan'
import { useTaiDuLieu } from '../hooks/useTaiDuLieu'
import { tachDiaChi } from '../lib/diaChi'

const thanhLuaChon = (cacTen: string[]) => cacTen.map((ten) => ({ value: ten, label: ten }))

export default function ChonDiaChi({ diaChiBanDau = '' }: { diaChiBanDau?: string }) {
  const [ban] = useState(() => tachDiaChi(diaChiBanDau))
  const [tinhThanh, setTinhThanh] = useState<string | null>(ban.tinhThanh || null)
  const [phuongXa, setPhuongXa] = useState<string | null>(ban.phuongXa || null)
  const { duLieu: cacTinhThanh = [] } = useTaiDuLieu<string[]>('/hanh-chinh/tinh-thanh')
  const { duLieu: cacPhuongXa = [], dangTai: dangTaiPhuongXa } = useTaiDuLieu<string[]>(tinhThanh ? '/hanh-chinh/phuong-xa' : null, { tinhThanh })

  return (
    <>
      <OChonTimKiem
        name="tinhThanh"
        label="Tỉnh/Thành phố"
        required
        placeholder="Gõ để tìm tỉnh/thành phố"
        options={thanhLuaChon(cacTinhThanh)}
        value={tinhThanh}
        onChange={(giaTri) => {
          setTinhThanh(giaTri)
          setPhuongXa(null)
        }}
      />
      <OChonTimKiem
        name="phuongXa"
        label="Phường/Xã"
        required
        disabled={!tinhThanh || dangTaiPhuongXa}
        placeholder={tinhThanh ? 'Gõ để tìm phường/xã' : 'Chọn tỉnh/thành phố trước'}
        options={thanhLuaChon(cacPhuongXa)}
        value={phuongXa}
        onChange={setPhuongXa}
      />
      <TruongNhap
        name="diaChiChiTiet"
        label="Địa chỉ chi tiết"
        required
        maxLength={150}
        placeholder="Số nhà, tên đường (hoặc thôn, xóm, ấp)"
        autoComplete="street-address"
        className="sm:col-span-2"
        defaultValue={ban.diaChiChiTiet}
      />
    </>
  )
}
