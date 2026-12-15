import { SanPhamService } from '../san-pham/san-pham.service';
import { taoMaDanhMuc, taoMaPhieu } from '../../common/utils/dinh-dang-ma';
import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, EntityManager, Repository } from 'typeorm';
import { PhieuNhapXuat } from './entities/phieu-nhap-xuat.entities';
import { ChiTietPhieuKho } from './entities/chi-tiet-phieu-kho.entities';
import { SanPham } from '../san-pham/entities/san-pham.entities';
import { ChiTietSanPham } from '../san-pham/entities/chi-tiet-san-pham.entities';
import { NhanVien } from '../nhan-vien/entities/nhan-vien.entities';
import { LoaiPhieuKho } from '../../common/enums/loai-phieu-kho.enum';
import { NhapKhoDTO } from './dto/nhap-kho.dto';
import { LocPhieuKhoDTO } from './dto/loc-phieu-kho.dto';
import { XuatKhoDTO } from './dto/xuat-kho.dto';
import { LyDoXuatKho } from '../../common/enums/ly-do-xuat-kho.enum';
import { LocSerialDTO } from './dto/loc-serial.dto';
import { DanhMuc } from '../danh-muc/entities/danh-muc.entities';
import { NhaSanXuat } from '../nha-san-xuat/entities/nha-san-xuat.entities';

const NHAN_LY_DO: Record<LyDoXuatKho, string> = {
  [LyDoXuatKho.TRA_NHA_CUNG_CAP]: 'Trả nhà cung cấp',
  [LyDoXuatKho.HANG_HONG]: 'Hàng hỏng',
  [LyDoXuatKho.MAT]: 'Mất hàng',
  [LyDoXuatKho.NOI_BO]: 'Dùng nội bộ',
  [LyDoXuatKho.KHAC]: 'Lý do khác',
}

export const tenNguoiLap = (nhanVien: NhanVien | null) => nhanVien?.hoTen ?? 'Quản trị viên'

const maPhieu = (loai: LoaiPhieuKho, id: number) => taoMaPhieu(loai === LoaiPhieuKho.NHAP ? 'PN' : 'PX', id)

@Injectable()
export class PhieuKhoService {
  constructor(
    @InjectRepository(PhieuNhapXuat) private readonly phieuRepo: Repository<PhieuNhapXuat>,
    private readonly dataSource: DataSource,
    private readonly sanPhamService: SanPhamService,
  ) { }

  async timTatCa(loc: LocPhieuKhoDTO) {
    const trang = loc.trang ?? 1
    const soLuong = loc.soLuong ?? 20

    const query = this.phieuRepo.createQueryBuilder('p').leftJoinAndSelect('p.nhanVien', 'nv').leftJoinAndSelect('p.nhaSanXuat', 'nsx')
    if (loc.loai) query.where('p.loai = :loai', { loai: loc.loai })
    const [dsPhieu, tong] = await query.orderBy('p.id', 'DESC').skip((trang - 1) * soLuong).take(soLuong).getManyAndCount()

    const ids = dsPhieu.map((p) => p.id)
    const cacDong = ids.length
      ? await this.dataSource.getRepository(ChiTietPhieuKho).createQueryBuilder('ct')
        .innerJoin('ct.sanPham', 'sp')
        .select('ct.id_phieu_nhap_xuat', 'idPhieu')
        .addSelect('sp.id', 'idSanPham')
        .addSelect('sp.ten', 'ten')
        .addSelect('ct.so_luong', 'soLuong')
        .where('ct.id_phieu_nhap_xuat IN (:...ids)', { ids })
        .orderBy('ct.id', 'ASC')
        .getRawMany<{ idPhieu: number; idSanPham: number; ten: string; soLuong: number }>()
      : []

    const idCacPhieuNhap = dsPhieu.filter((p) => p.loai === LoaiPhieuKho.NHAP).map((p) => p.id)
    const cacSerialDaNhap = idCacPhieuNhap.length
      ? await this.dataSource.getRepository(ChiTietSanPham).createQueryBuilder('c')
        .select('c.id_phieu_nhap', 'idPhieu')
        .addSelect('c.so_serial', 'soSerial')
        .where('c.id_phieu_nhap IN (:...idCacPhieuNhap)', { idCacPhieuNhap })
        .orderBy('c.id', 'ASC')
        .getRawMany<{ idPhieu: number; soSerial: string }>()
      : []

    return {
      duLieu: dsPhieu.map((p) => {
        const dongCuaPhieu = cacDong.filter((d) => d.idPhieu === p.id).map(({ idSanPham, ten, soLuong }) => ({ idSanPham, ten, soLuong }))
        return {
          id: p.id,
          ma: maPhieu(p.loai, p.id),
          loai: p.loai,
          ngayLap: p.ngayLap,
          nhanVien: tenNguoiLap(p.nhanVien),
          nhaSanXuat: p.nhaSanXuat?.ten ?? null,
          ghiChu: p.ghiChu,
          tongSoLuong: dongCuaPhieu.reduce((tongSl, d) => tongSl + d.soLuong, 0),
          cacDong: dongCuaPhieu,
          cacSerial: cacSerialDaNhap.filter((d) => d.idPhieu === p.id).map((d) => d.soSerial),
        }
      }),
      tong,
      trang,
      soLuong,
      tongTrang: Math.ceil(tong / soLuong),
    }
  }

  async timSerialTrongKho(idSanPham: number, loc: LocSerialDTO) {
    const sanPham = await this.dataSource.getRepository(SanPham).findOne({ where: { id: idSanPham } })
    if (!sanPham || sanPham.trangThai === 'da_xoa') {
      throw new NotFoundException('Không tìm thấy sản phẩm')
    }

    const trang = loc.trang ?? 1
    const soLuong = loc.soLuong ?? 50
    const query = this.dataSource.getRepository(ChiTietSanPham).createQueryBuilder('c')
      .where('c.id_san_pham = :idSanPham', { idSanPham })
      .andWhere("c.trang_thai = 'trong_kho'")
    if (loc.query) query.andWhere('c.so_serial LIKE :q', { q: `%${loc.query}%` })

    const [cacSerial, tong] = await query.orderBy('c.ngay_nhap', 'ASC').addOrderBy('c.id', 'ASC').skip((trang - 1) * soLuong).take(soLuong).getManyAndCount()

    return {
      sanPham: { id: sanPham.id, ten: sanPham.ten },
      duLieu: cacSerial.map((serial) => ({ soSerial: serial.soSerial, ngayNhap: serial.ngayNhap })),
      tong,
      trang,
      soLuong,
      tongTrang: Math.ceil(tong / soLuong),
    }
  }

  async timSanPham(tuKhoa?: string) {
    const query = this.dataSource.getRepository(SanPham).createQueryBuilder('sp').innerJoin('sp.danhMuc', 'dm').leftJoin('sp.nhaSanXuat', 'nsx').where("sp.trang_thai <> 'da_xoa'")
    if (tuKhoa) query.andWhere('(sp.ten LIKE :q OR sp.thuong_hieu LIKE :q)', { q: `%${tuKhoa}%` })

    const dsSanPham = await query
      .select('sp.id', 'id')
      .addSelect('sp.ten', 'ten')
      .addSelect('sp.thuong_hieu', 'thuongHieu')
      .addSelect('dm.ten', 'danhMuc')
      .addSelect('nsx.id', 'idNhaSanXuat')
      .addSelect('nsx.ten', 'nhaSanXuat')
      .addSelect('sp.trang_thai', 'trangThai')
      .orderBy('sp.ten', 'ASC')
      .limit(20)
      .getRawMany<{ id: number; ten: string; thuongHieu: string | null; danhMuc: string; idNhaSanXuat: number | null; nhaSanXuat: string | null; trangThai: string }>()

    const ids = dsSanPham.map((sp) => sp.id)
    const tonKho = ids.length
      ? await this.dataSource.getRepository(ChiTietSanPham).createQueryBuilder('c')
        .select('c.id_san_pham', 'idSanPham')
        .addSelect('COUNT(*)', 'soLuong')
        .where('c.id_san_pham IN (:...ids)', { ids })
        .andWhere("c.trang_thai = 'trong_kho'")
        .groupBy('c.id_san_pham')
        .getRawMany<{ idSanPham: number; soLuong: string }>()
      : []

    return dsSanPham.map((sp) => ({ ...sp, tonKho: Number(tonKho.find((t) => t.idSanPham === sp.id)?.soLuong ?? 0) }))
  }

  async nhapKho(dto: NhapKhoDTO, idTaiKhoan: number) {
    const nhanVien = await this.timNhanVienLapPhieu(idTaiKhoan)
    this.kiemTraCacDong(dto)

    try {
      return await this.dataSource.transaction(async (manager) => {
        const nhaSanXuat = dto.idNhaSanXuat ? await manager.findOne(NhaSanXuat, { where: { id: dto.idNhaSanXuat } }) : null
        if (dto.idNhaSanXuat && !nhaSanXuat) {
          throw new BadRequestException('Nhà sản xuất không tồn tại')
        }
        const phieu = await manager.save(PhieuNhapXuat, { nhanVien, nhaSanXuat, loai: LoaiPhieuKho.NHAP, ghiChu: dto.ghiChu ?? null })
        const ketQua: { idSanPham: number; ten: string; soLuong: number; sanPhamMoi: boolean; cacSerial: string[] }[] = []
        const cacDongTheoThuTu = [...dto.cacDong].sort((a, b) => (a.idSanPham ?? 0) - (b.idSanPham ?? 0))

        for (const dong of cacDongTheoThuTu) {
          if (dong.sanPhamMoi && !(await manager.findOne(DanhMuc, { where: { id: dong.sanPhamMoi.idDanhMuc, daXoa: false }, lock: { mode: 'pessimistic_read' } }))) {
            throw new BadRequestException('Danh mục không tồn tại')
          }
          if (dong.sanPhamMoi) {
            await this.sanPhamService.kiemTraTenSanPhamChuaCo(manager, dong.sanPhamMoi.ten)
          }
          const sanPham = dong.sanPhamMoi
            ? await manager.save(SanPham, { danhMuc: { id: dong.sanPhamMoi.idDanhMuc }, ten: dong.sanPhamMoi.ten, thuongHieu: dong.sanPhamMoi.thuongHieu ?? null, gia: 0, trangThai: 'cho_bo_sung', nhaSanXuat })
            : await manager.findOne(SanPham, { where: { id: dong.idSanPham }, relations: { nhaSanXuat: true }, lock: { mode: 'pessimistic_write' } })
          if (!sanPham || sanPham.trangThai === 'da_xoa') {
            throw new NotFoundException('Không tìm thấy sản phẩm có mã ' + dong.idSanPham)
          }
          if (nhaSanXuat && sanPham.nhaSanXuat && sanPham.nhaSanXuat.id !== nhaSanXuat.id) {
            throw new BadRequestException(`"${sanPham.ten}" thuộc nhà sản xuất ${sanPham.nhaSanXuat.ten}, không nhập được trong phiếu của ${nhaSanXuat.ten}`)
          }

          const tenDanhMuc = await this.layTenDanhMuc(manager, sanPham.id)
          const cacSerial = dong.cacSerial ?? (await this.sinhSerial(manager, tenDanhMuc, dong.soLuong))
          this.kiemTraTienToSerial(cacSerial, tenDanhMuc)
          await manager.save(ChiTietSanPham, cacSerial.map((soSerial) => ({ sanPham: { id: sanPham.id }, phieuNhap: { id: phieu.id }, soSerial })))
          await manager.save(ChiTietPhieuKho, { phieuNhapXuat: phieu, sanPham: { id: sanPham.id }, soLuong: dong.soLuong })
          ketQua.push({ idSanPham: sanPham.id, ten: sanPham.ten, soLuong: dong.soLuong, sanPhamMoi: !!dong.sanPhamMoi, cacSerial })
        }

        return { id: phieu.id, ma: maPhieu(LoaiPhieuKho.NHAP, phieu.id), ngayLap: phieu.ngayLap, nhanVien: tenNguoiLap(nhanVien), nhaSanXuat: nhaSanXuat?.ten ?? null, ghiChu: phieu.ghiChu, cacDong: ketQua }
      })
    } catch (error) {
      const loi = error as { code?: string; sqlMessage?: string }
      if (loi.code === 'ER_DUP_ENTRY') {
        const soSerial = /Duplicate entry '([^']+)'/.exec(loi.sqlMessage ?? '')?.[1]
        throw new ConflictException('Số serial đã tồn tại trong kho: ' + (soSerial ?? ''))
      }
      if (loi.code === 'ER_NO_REFERENCED_ROW_2') {
        throw new BadRequestException('Danh mục không tồn tại')
      }
      throw error
    }
  }

  async xuatKho(dto: XuatKhoDTO, idTaiKhoan: number) {
    const nhanVien = await this.timNhanVienLapPhieu(idTaiKhoan)
    this.kiemTraDongXuat(dto)

    return this.dataSource.transaction(async (manager) => {
      const ghiChu = NHAN_LY_DO[dto.lyDo] + (dto.ghiChu ? ' · ' + dto.ghiChu : '')
      const phieu = await manager.save(PhieuNhapXuat, { nhanVien, loai: LoaiPhieuKho.XUAT, ghiChu })
      const ketQua: { idSanPham: number; ten: string; soLuong: number; cacSerial: string[] }[] = []

      const cacDongTheoThuTu = [...dto.cacDong].sort((a, b) => a.idSanPham - b.idSanPham)
      for (const dong of cacDongTheoThuTu) {
        const sanPham = await manager.findOne(SanPham, { where: { id: dong.idSanPham } })
        if (!sanPham || sanPham.trangThai === 'da_xoa') {
          throw new NotFoundException('Không tìm thấy sản phẩm có mã ' + dong.idSanPham)
        }

        const cacSerial = dong.cacSerial
          ? await this.layTheoSoSerial(manager, sanPham, dong.cacSerial)
          : await this.layTheoThuTuNhap(manager, sanPham, dong.soLuong)
        for (const serial of cacSerial) {
          serial.trangThai = 'loi'
        }
        await manager.save(cacSerial)
        await manager.save(ChiTietPhieuKho, { phieuNhapXuat: phieu, sanPham: { id: sanPham.id }, soLuong: dong.soLuong })
        ketQua.push({ idSanPham: sanPham.id, ten: sanPham.ten, soLuong: dong.soLuong, cacSerial: cacSerial.map((serial) => serial.soSerial) })
      }

      return { id: phieu.id, ma: maPhieu(LoaiPhieuKho.XUAT, phieu.id), ngayLap: phieu.ngayLap, nhanVien: tenNguoiLap(nhanVien), ghiChu: phieu.ghiChu, cacDong: ketQua }
    })
  }

  // Quản trị viên không có hồ sơ nhân viên nên phiếu do họ lập để trống người lập
  private timNhanVienLapPhieu(idTaiKhoan: number) {
    return this.dataSource.getRepository(NhanVien).findOne({ where: { taiKhoan: { id: idTaiKhoan } } })
  }

  private kiemTraDongXuat(dto: XuatKhoDTO) {
    const daCo = new Set<number>()
    const tatCaSerial = new Set<string>()

    for (const dong of dto.cacDong) {
      if (daCo.has(dong.idSanPham)) {
        throw new BadRequestException('Một sản phẩm chỉ được xuất hiện ở một dòng trong cùng phiếu')
      }
      daCo.add(dong.idSanPham)

      if (dong.cacSerial) {
        if (dong.cacSerial.length !== dong.soLuong) {
          throw new BadRequestException(`Số serial (${dong.cacSerial.length}) phải bằng số lượng xuất (${dong.soLuong})`)
        }
        for (const soSerial of dong.cacSerial) {
          if (tatCaSerial.has(soSerial)) {
            throw new BadRequestException('Số serial bị trùng trong phiếu: ' + soSerial)
          }
          tatCaSerial.add(soSerial)
        }
      }
    }
  }

  private async layTheoSoSerial(manager: EntityManager, sanPham: SanPham, cacSoSerial: string[]) {
    const cacSerial = await manager.createQueryBuilder(ChiTietSanPham, 'c')
      .where('c.id_san_pham = :idSanPham', { idSanPham: sanPham.id })
      .andWhere('c.so_serial IN (:...cacSoSerial)', { cacSoSerial })
      .setLock('pessimistic_write')
      .getMany()

    for (const soSerial of cacSoSerial) {
      const serial = cacSerial.find((s) => s.soSerial === soSerial)
      if (!serial) {
        const coO = await manager.exists(ChiTietSanPham, { where: { soSerial } })
        if (coO) throw new ConflictException(`Serial ${soSerial} không thuộc sản phẩm "${sanPham.ten}"`)
        throw new NotFoundException('Không tìm thấy serial ' + soSerial)
      }
      if (serial.trangThai !== 'trong_kho') {
        throw new ConflictException(`Serial ${soSerial} không còn trong kho`)
      }
    }
    return cacSerial
  }

  private async layTheoThuTuNhap(manager: EntityManager, sanPham: SanPham, soLuong: number) {
    const cacSerial = await manager.createQueryBuilder(ChiTietSanPham, 'c')
      .where('c.id_san_pham = :idSanPham', { idSanPham: sanPham.id })
      .andWhere("c.trang_thai = 'trong_kho'")
      .orderBy('c.ngay_nhap', 'ASC')
      .addOrderBy('c.id', 'ASC')
      .limit(soLuong)
      .setLock('pessimistic_write')
      .getMany()

    if (cacSerial.length < soLuong) {
      throw new ConflictException(`"${sanPham.ten}" chỉ còn ${cacSerial.length} sản phẩm trong kho, cần xuất ${soLuong}`)
    }
    return cacSerial
  }

  private kiemTraCacDong(dto: NhapKhoDTO) {
    const daCo = new Set<number>()
    const tatCaSerial = new Set<string>()

    for (const dong of dto.cacDong) {
      if (!!dong.idSanPham === !!dong.sanPhamMoi) {
        throw new BadRequestException('Mỗi dòng phải chọn sản phẩm có sẵn hoặc khai báo sản phẩm mới (chỉ một trong hai)')
      }
      if (dong.idSanPham) {
        if (daCo.has(dong.idSanPham)) {
          throw new BadRequestException('Một sản phẩm chỉ được xuất hiện ở một dòng trong cùng phiếu')
        }
        daCo.add(dong.idSanPham)
      }
      if (dong.cacSerial) {
        if (dong.cacSerial.length !== dong.soLuong) {
          throw new BadRequestException(`Số serial (${dong.cacSerial.length}) phải bằng số lượng nhập (${dong.soLuong})`)
        }
        for (const soSerial of dong.cacSerial) {
          if (tatCaSerial.has(soSerial)) {
            throw new BadRequestException('Số serial bị trùng trong phiếu: ' + soSerial)
          }
          tatCaSerial.add(soSerial)
        }
      }
    }
  }

  private async sinhSerial(manager: EntityManager, tenDanhMuc: string, soLuong: number) {
    const tienTo = 'SN-' + taoMaDanhMuc(tenDanhMuc) + '-'
    const lonNhat = await manager.createQueryBuilder(ChiTietSanPham, 'c')
      .select('MAX(CAST(SUBSTRING(c.so_serial, :viTri) AS UNSIGNED))', 'so')
      .where('c.so_serial LIKE :mau', { mau: tienTo + '%', viTri: tienTo.length + 1 })
      .setLock('pessimistic_write')
      .getRawOne<{ so: string | null }>()
    const batDau = Number(lonNhat?.so ?? 0) + 1

    if (batDau + soLuong - 1 > 999999) {
      throw new ConflictException('Đã hết dải số serial cho sản phẩm này')
    }
    return Array.from({ length: soLuong }, (_, i) => tienTo + String(batDau + i).padStart(4, '0'))
  }

  private kiemTraTienToSerial(cacSerial: string[], tenDanhMuc: string) {
    const tienTo = 'SN-' + taoMaDanhMuc(tenDanhMuc) + '-'
    const serialSai = cacSerial.find((soSerial) => !soSerial.startsWith(tienTo))
    if (serialSai) {
      throw new BadRequestException(`Serial ${serialSai} phải bắt đầu bằng ${tienTo} theo danh mục "${tenDanhMuc}"`)
    }
  }

  private async layTenDanhMuc(manager: EntityManager, idSanPham: number) {
    const [dong] = await manager.query<{ ten: string }[]>(
      `SELECT dm.ten FROM danh_muc dm JOIN san_pham sp ON sp.id_danh_muc = dm.id WHERE sp.id = ?`,
      [idSanPham]
    )
    return dong.ten
  }
}
