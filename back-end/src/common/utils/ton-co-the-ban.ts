import { TrangThaiDonHang } from '../enums/trang-thai-don-hang.enum';

export const tonCoTheBanSql = (bangSanPham: string) => `GREATEST(
  (SELECT COUNT(*) FROM chi_tiet_san_pham c WHERE c.id_san_pham = ${bangSanPham}.id AND c.trang_thai = 'trong_kho')
  - (SELECT COALESCE(SUM(ct.so_luong), 0) FROM chi_tiet_don_hang ct JOIN don_hang dh ON dh.id = ct.id_don_hang
     WHERE ct.id_san_pham = ${bangSanPham}.id AND dh.trang_thai = '${TrangThaiDonHang.CHO_XAC_NHAN}'),
  0)`
