import { BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { DataSource } from 'typeorm';
import { DonHangService } from './don-hang.service';
import { DonHangQuanLyService } from './don-hang-quan-ly.service';
import { MaGiamGiaService } from '../ma-giam-gia/ma-giam-gia.service';
import { BanDoService } from '../tra-cuu-dia-chi/ban-do.service';
import type { DatHangDTO } from './dto/tao-don-hang.dto';
import { TrangThaiDonHang } from '../../common/enums/trang-thai-don-hang.enum';

const PHUT = 60 * 1000

describe('DonHangService', () => {
  let service: DonHangService
  const timSanPham = jest.fn()
  const timDon = jest.fn()
  const dataSource = {
    getRepository: () => ({ find: timSanPham, findOne: timDon }),
    transaction: jest.fn(),
  }
  const maGiamGia = { tinhGiam: jest.fn() }
  const banDo = { khongCoTrenBanDo: jest.fn() }
  const quanLy = { doiTrangThai: jest.fn(), xemChiTiet: jest.fn() }

  beforeEach(async () => {
    jest.resetAllMocks()
    const module = await Test.createTestingModule({
      providers: [
        DonHangService,
        { provide: DataSource, useValue: dataSource },
        { provide: MaGiamGiaService, useValue: maGiamGia },
        { provide: BanDoService, useValue: banDo },
        { provide: DonHangQuanLyService, useValue: quanLy },
      ],
    }).compile()
    service = module.get(DonHangService)
  })

  describe('tạm tính', () => {
    const cacDong = [{ idSanPham: 1, soLuong: 1 }]

    it('thu phí giao 30.000đ khi tạm tính dưới 5.000.000đ', async () => {
      timSanPham.mockResolvedValue([{ id: 1, gia: 4_999_000 }])
      await expect(service.tamTinh({ cacDong })).resolves.toMatchObject({ phiVanChuyen: 30_000, tongTien: 5_029_000 })
    })

    it('miễn phí giao từ 5.000.000đ', async () => {
      timSanPham.mockResolvedValue([{ id: 1, gia: 5_000_000 }])
      await expect(service.tamTinh({ cacDong })).resolves.toMatchObject({ phiVanChuyen: 0, tongTien: 5_000_000 })
    })

    it('gộp các dòng trùng sản phẩm và trừ mã giảm giá', async () => {
      timSanPham.mockResolvedValue([{ id: 1, gia: 3_000_000 }])
      maGiamGia.tinhGiam.mockResolvedValue({ tienGiam: 500_000 })
      const ketQua = await service.tamTinh({ cacDong: [...cacDong, ...cacDong], maGiamGia: 'TECH10' })
      expect(ketQua).toMatchObject({ tamTinh: 6_000_000, tienGiam: 500_000, tongTien: 5_500_000 })
    })

    it('vẫn tính tiền và báo lỗi khi mã giảm giá không dùng được', async () => {
      timSanPham.mockResolvedValue([{ id: 1, gia: 6_000_000 }])
      maGiamGia.tinhGiam.mockRejectedValue(new BadRequestException('Mã đã hết hạn'))
      const ketQua = await service.tamTinh({ cacDong, maGiamGia: 'CU' })
      expect(ketQua).toMatchObject({ tienGiam: 0, thongBaoMa: 'Mã đã hết hạn' })
    })

    it('từ chối sản phẩm đã ngừng bán', async () => {
      timSanPham.mockResolvedValue([])
      await expect(service.tamTinh({ cacDong })).rejects.toThrow(BadRequestException)
    })
  })

  describe('đặt hàng', () => {
    const don = { cacDong: [{ idSanPham: 1, soLuong: 2 }] } as DatHangDTO

    it('chặn địa chỉ không có trên bản đồ, không tạo đơn', async () => {
      banDo.khongCoTrenBanDo.mockResolvedValue(true)
      await expect(service.datHang(don)).rejects.toThrow('Địa chỉ không tìm thấy trên bản đồ')
      expect(dataSource.transaction).not.toHaveBeenCalled()
    })

    it('từ chối khi số lượng trong kho không đủ', async () => {
      const truyVan = {
        select: () => truyVan, addSelect: () => truyVan, where: () => truyVan, andWhere: () => truyVan, groupBy: () => truyVan,
        getRawMany: async () => [{ idSanPham: 1, soLuong: '1' }],
      }
      const manager = { find: async () => [{ id: 1, ten: 'CPU', gia: 1 }], createQueryBuilder: () => truyVan }
      dataSource.transaction.mockImplementation((chay) => chay(manager))
      await expect(service.datHang(don)).rejects.toThrow(new ConflictException('"CPU" chỉ còn 1 sản phẩm trong kho'))
    })
  })

  describe('khách hủy đơn', () => {
    const donDangKhoa = (trangThai: TrangThaiDonHang, soPhutTruoc: number) => {
      timDon.mockResolvedValue({ khachHang: null })
      quanLy.doiTrangThai.mockImplementation(async (_ma, _moi, _nguoi, kiemTra) =>
        kiemTra({ trangThai, ngayDat: new Date(Date.now() - soPhutTruoc * PHUT) }))
      quanLy.xemChiTiet.mockResolvedValue({ trangThai: TrangThaiDonHang.DA_HUY, ngayDat: new Date() })
    }

    it('cho hủy đơn chờ xác nhận trong vòng 1 giờ', async () => {
      donDangKhoa(TrangThaiDonHang.CHO_XAC_NHAN, 30)
      await expect(service.huyDon('TZ1')).resolves.toMatchObject({ trangThai: TrangThaiDonHang.DA_HUY })
    })

    it('không cho hủy đơn đã đặt quá 1 giờ', async () => {
      donDangKhoa(TrangThaiDonHang.CHO_XAC_NHAN, 61)
      await expect(service.huyDon('TZ1')).rejects.toThrow('quá 1 giờ')
    })

    it('không cho hủy đơn đã xác nhận', async () => {
      donDangKhoa(TrangThaiDonHang.DA_XAC_NHAN, 1)
      await expect(service.huyDon('TZ1')).rejects.toThrow(ConflictException)
    })

    it('không cho người khác hủy đơn của khách có tài khoản', async () => {
      timDon.mockResolvedValue({ khachHang: { taiKhoan: { id: 7 } } })
      await expect(service.huyDon('TZ1')).rejects.toThrow(NotFoundException)
      expect(quanLy.doiTrangThai).not.toHaveBeenCalled()
    })
  })
})
