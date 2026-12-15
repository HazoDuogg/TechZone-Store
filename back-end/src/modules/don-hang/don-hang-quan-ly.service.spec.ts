import { BadRequestException, ConflictException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { DonHangQuanLyService } from './don-hang-quan-ly.service';
import { DonHang } from './entities/don-hang.entities';
import { BanDoService } from '../tra-cuu-dia-chi/ban-do.service';
import type { SuaGiaoHangDTO } from './dto/sua-giao-hang.dto';
import { TrangThaiDonHang } from '../../common/enums/trang-thai-don-hang.enum';

describe('DonHangQuanLyService', () => {
  let service: DonHangQuanLyService
  const manager = { findOne: jest.fn(), save: jest.fn() }
  const dataSource = {
    transaction: (chay: (m: typeof manager) => Promise<void>) => chay(manager),
    getRepository: () => ({ findOne: async () => null }),
  }
  const donHangRepo = { findOne: jest.fn() }
  const banDo = { khongCoTrenBanDo: jest.fn() }
  const dto: SuaGiaoHangDTO = {
    tenNguoiNhan: 'Trần Thị B',
    soDienThoai: '0912345678',
    tinhThanh: 'Thành phố Hồ Chí Minh',
    phuongXa: 'Phường Chợ Quán',
    diaChiChiTiet: '197 Trần Phú',
  }

  beforeEach(async () => {
    jest.resetAllMocks()
    donHangRepo.findOne.mockResolvedValue({ chiTietDonHang: [] })
    const module = await Test.createTestingModule({
      providers: [
        DonHangQuanLyService,
        { provide: getRepositoryToken(DonHang), useValue: donHangRepo },
        { provide: DataSource, useValue: dataSource },
        { provide: BanDoService, useValue: banDo },
      ],
    }).compile()
    service = module.get(DonHangQuanLyService)
  })

  describe('sửa thông tin giao hàng', () => {
    it.each([TrangThaiDonHang.CHO_XAC_NHAN, TrangThaiDonHang.DA_XAC_NHAN])('cho sửa khi đơn ở trạng thái %s', async (trangThai) => {
      manager.findOne.mockResolvedValue({ trangThai })
      await service.suaGiaoHang('TZ1', dto)
      expect(manager.save).toHaveBeenCalledWith(expect.objectContaining({
        tenNguoiNhan: 'Trần Thị B',
        diaChi: '197 Trần Phú, Phường Chợ Quán, Thành phố Hồ Chí Minh',
      }))
    })

    it.each([TrangThaiDonHang.DANG_GIAO, TrangThaiDonHang.HOAN_TAT, TrangThaiDonHang.DA_HUY])('không cho sửa khi đơn ở trạng thái %s', async (trangThai) => {
      manager.findOne.mockResolvedValue({ trangThai })
      await expect(service.suaGiaoHang('TZ1', dto)).rejects.toThrow(ConflictException)
      expect(manager.save).not.toHaveBeenCalled()
    })

    it('chặn địa chỉ không có trên bản đồ', async () => {
      banDo.khongCoTrenBanDo.mockResolvedValue(true)
      await expect(service.suaGiaoHang('TZ1', dto)).rejects.toThrow(BadRequestException)
      expect(manager.save).not.toHaveBeenCalled()
    })
  })
})
