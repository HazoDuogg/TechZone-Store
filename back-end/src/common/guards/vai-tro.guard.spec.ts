import { ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { VaiTroGuard } from './vai-tro.guard';
import { CanVaiTro, CanViTri } from '../decorators/vai-tro.decorator';
import { VaiTro } from '../enums/vai-tro.enum';
import { ViTri } from '../enums/vi-tri.enum';

describe('VaiTroGuard', () => {
  class ApiKho {
    @CanVaiTro([VaiTro.ADMIN, VaiTro.NHAN_VIEN])
    @CanViTri([ViTri.KHO])
    nhapKho(this: void) { }
  }

  const goi = (user: { vaiTro: VaiTro; viTri?: ViTri; quyenThem?: ViTri[] }) =>
    new VaiTroGuard(new Reflector()).canActivate({
      getHandler: () => ApiKho.prototype.nhapKho,
      getClass: () => ApiKho,
      switchToHttp: () => ({ getRequest: () => ({ user }) }),
    } as unknown as ExecutionContext)

  it('cho nhân viên đúng vị trí', () => {
    expect(goi({ vaiTro: VaiTro.NHAN_VIEN, viTri: ViTri.KHO })).toBe(true)
  })

  it('cho nhân viên được cấp thêm quyền', () => {
    expect(goi({ vaiTro: VaiTro.NHAN_VIEN, viTri: ViTri.BAN_HANG, quyenThem: [ViTri.KHO] })).toBe(true)
  })

  it('cho quản trị viên dù không có vị trí', () => {
    expect(goi({ vaiTro: VaiTro.ADMIN })).toBe(true)
  })

  it('chặn nhân viên sai vị trí', () => {
    expect(() => goi({ vaiTro: VaiTro.NHAN_VIEN, viTri: ViTri.KY_THUAT })).toThrow(ForbiddenException)
  })

  it('chặn khách hàng', () => {
    expect(() => goi({ vaiTro: VaiTro.KHACH_HANG })).toThrow(ForbiddenException)
  })
})
