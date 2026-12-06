import { BadRequestException, GoneException, Injectable, NotFoundException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { SanPhamService } from '../san-pham/san-pham.service';
import { BuildPcService } from '../build-pc/build-pc.service';
import { NhuCauBuildPc } from '../build-pc/dto/de-xuat-build-pc.dto';

type KetQuaCongCu = Record<string, unknown>

const SO_KET_QUA_TOI_DA = 8
const SO_SAN_PHAM_SO_SANH_TOI_DA = 3
const CAC_CACH_SAP_XEP = ['moi', 'gia-tang', 'gia-giam'] as const

const laSo = (giaTri: unknown) => (typeof giaTri === 'number' && Number.isFinite(giaTri) ? Math.trunc(giaTri) : undefined)
const laChuoi = (giaTri: unknown) => (typeof giaTri === 'string' && giaTri.trim() ? giaTri.trim().slice(0, 100) : undefined)

@Injectable()
export class CongCuTroLyService {
  constructor(
    private readonly sanPhamService: SanPhamService,
    private readonly buildPcService: BuildPcService,
    private readonly dataSource: DataSource,
  ) { }

  async thucThi(ten: string, thamSo: Record<string, unknown> = {}): Promise<KetQuaCongCu> {
    try {
      switch (ten) {
        case 'tim_san_pham':
          return await this.timSanPham(thamSo)
        case 'xem_san_pham':
          return await this.xemSanPham(laSo(thamSo.id))
        case 'so_sanh_san_pham':
          return await this.soSanh(thamSo.cacMa)
        case 'goi_y_cau_hinh':
          return await this.goiYCauHinh(laSo(thamSo.nganSach), laChuoi(thamSo.nhuCau))
        default:
          return { loi: 'Công cụ không tồn tại' }
      }
    } catch (error) {
      if (error instanceof BadRequestException || error instanceof NotFoundException || error instanceof GoneException) {
        return { loi: error.message }
      }
      return { loi: 'Không tra cứu được lúc này' }
    }
  }

  private async timSanPham(thamSo: Record<string, unknown>): Promise<KetQuaCongCu> {
    const tenDanhMuc = laChuoi(thamSo.danhMuc)
    let danhMuc: number | undefined

    if (tenDanhMuc) {
      const dong = await this.dataSource.query<{ id: number }[]>(
        'SELECT id FROM danh_muc WHERE da_xoa = 0 AND (LOWER(ten) = LOWER(?) OR ten LIKE ?) ORDER BY LOWER(ten) = LOWER(?) DESC, id LIMIT 1',
        [tenDanhMuc, `%${tenDanhMuc.replace(/[\\%_]/g, '\\$&')}%`, tenDanhMuc],
      )
      if (!dong[0]) {
        const cacDanhMuc = await this.dataSource.query<{ ten: string }[]>('SELECT ten FROM danh_muc WHERE da_xoa = 0 ORDER BY id')
        return { loi: `Không có danh mục "${tenDanhMuc}"`, cacDanhMucHienCo: cacDanhMuc.map((d) => d.ten) }
      }
      danhMuc = dong[0].id
    }

    const sapXep = CAC_CACH_SAP_XEP.find((cach) => cach === thamSo.sapXep)
    const soLuong = Math.min(Math.max(laSo(thamSo.soLuong) ?? 5, 1), SO_KET_QUA_TOI_DA)
    const giaTu = laSo(thamSo.giaTu)
    const giaDen = laSo(thamSo.giaDen)
    const ketQua = await this.sanPhamService.timTatCaSanPham({
      danhMuc,
      query: laChuoi(thamSo.tuKhoa),
      giaTu: giaTu !== undefined && giaTu >= 0 ? giaTu : undefined,
      giaDen: giaDen !== undefined && giaDen >= 0 ? giaDen : undefined,
      conHang: thamSo.conHang === true,
      sapXep,
      soLuong,
    })

    return {
      tongSoKhop: ketQua.tong,
      cacSanPham: ketQua.duLieu.map((sp) => ({
        id: sp.id,
        ten: sp.ten,
        thuongHieu: sp.thuongHieu,
        danhMuc: sp.danhMuc.ten,
        gia: sp.gia,
        giaNiemYet: sp.giaNiemYet,
        tonKho: sp.tonKho,
        thongSo: sp.thongSo,
      })),
    }
  }

  private async xemSanPham(id: number | undefined): Promise<KetQuaCongCu> {
    if (!id || id < 1) {
      return { loi: 'Mã sản phẩm không hợp lệ' }
    }
    try {
      const sp = await this.sanPhamService.timChiTietSanPham(id)
      return {
        id: sp.id,
        ten: sp.ten,
        thuongHieu: sp.thuongHieu,
        danhMuc: sp.danhMuc.ten,
        gia: sp.gia,
        giaNiemYet: sp.giaNiemYet,
        tonKho: sp.tonKho,
        soThangBaoHanh: sp.soThangBaoHanh,
        thongSo: sp.thongSo,
        moTa: sp.moTa?.slice(0, 400) ?? null,
      }
    } catch (error) {
      if (error instanceof NotFoundException || error instanceof GoneException) {
        return { id, loi: error.message }
      }
      throw error
    }
  }

  private async soSanh(cacMa: unknown): Promise<KetQuaCongCu> {
    const danhSach = Array.isArray(cacMa) ? [...new Set(cacMa.map(laSo).filter((ma): ma is number => ma !== undefined && ma > 0))] : []
    if (danhSach.length < 2) {
      return { loi: 'Cần ít nhất 2 mã sản phẩm khác nhau để so sánh' }
    }
    const cacSanPham = await Promise.all(danhSach.slice(0, SO_SAN_PHAM_SO_SANH_TOI_DA).map((ma) => this.xemSanPham(ma)))
    return { cacSanPham }
  }

  private async goiYCauHinh(nganSach: number | undefined, nhuCau: string | undefined): Promise<KetQuaCongCu> {
    const nhuCauHopLe = Object.values(NhuCauBuildPc).find((gia) => gia === nhuCau)
    if (!nganSach || !nhuCauHopLe) {
      return { loi: 'Cần ngân sách (đồng) và nhu cầu là choi_game, do_hoa hoặc van_phong' }
    }
    if (nganSach < 5_000_000 || nganSach > 200_000_000) {
      return { loi: 'Ngân sách phải từ 5.000.000 đến 200.000.000 đồng' }
    }

    const ketQua = await this.buildPcService.deXuat(nganSach, nhuCauHopLe)
    return {
      nganSach: ketQua.nganSach,
      tongTien: ketQua.tongTien,
      conLai: ketQua.conLai,
      cacLinhKien: ketQua.cacMuc.map((lk) => ({ id: lk.id, danhMuc: lk.danhMuc, ten: lk.ten, gia: lk.gia, tonKho: lk.tonKho })),
    }
  }
}
