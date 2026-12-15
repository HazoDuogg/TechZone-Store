import { useState } from 'react'
import OChonTimKiem from './OChonTimKiem'
import OGoiYDiaChi from './OGoiYDiaChi'
import { useTaiDuLieu } from '../hooks/useTaiDuLieu'
import { tachDiaChi } from '../lib/diaChi'

const thanhLuaChon = (cacTen: string[]) => cacTen.map((ten) => ({ value: ten, label: ten }))

export default function ChonDiaChi({ diaChiBanDau = '', onKiemTra }: { diaChiBanDau?: string; onKiemTra?: (choPhepDat: boolean) => void }) {
  const [ban] = useState(() => tachDiaChi(diaChiBanDau))
  const [tinhThanh, setTinhThanh] = useState<string | null>(ban.tinhThanh || null)
  const [phuongXa, setPhuongXa] = useState<string | null>(ban.phuongXa || null)
  const { duLieu: cacTinhThanh = [] } = useTaiDuLieu<string[]>('/tra-cuu-dia-chi/tinh-thanh')
  const { duLieu: cacPhuongXa = [], dangTai: dangTaiPhuongXa } = useTaiDuLieu<string[]>(tinhThanh ? '/tra-cuu-dia-chi/phuong-xa' : null, { tinhThanh })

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
      <OGoiYDiaChi tinhThanh={tinhThanh} phuongXa={phuongXa} giaTriBanDau={ban.diaChiChiTiet} onKiemTra={onKiemTra} />
    </>
  )
}
