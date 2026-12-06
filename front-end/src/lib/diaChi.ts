export function tachDiaChi(diaChi: string) {
  const cacPhan = diaChi.split(', ')
  if (cacPhan.length < 3) return { tinhThanh: '', phuongXa: '', diaChiChiTiet: diaChi }
  const tinhThanh = cacPhan.pop() ?? ''
  const phuongXa = cacPhan.pop() ?? ''
  return { tinhThanh, phuongXa, diaChiChiTiet: cacPhan.join(', ') }
}
