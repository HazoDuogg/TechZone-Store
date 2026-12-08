import { CanActivate, ExecutionContext, HttpException, HttpStatus, Injectable, mixin, Type } from '@nestjs/common';
import type { Request } from 'express';

const CUA_SO_MS = 10 * 60 * 1000
const SO_NGUOI_TOI_DA_TRONG_BO_NHO = 5000

export function GioiHanTanSuat(soLanToiDa: number, thongBao: string): Type<CanActivate> {
  @Injectable()
  class GioiHanTanSuatGuard implements CanActivate {
    private readonly lanGoi = new Map<string, number[]>()

    canActivate(context: ExecutionContext): boolean {
      const yeuCau = context.switchToHttp().getRequest<Request>()
      const khoa = yeuCau.ip ?? 'khong-ro'
      const bayGio = Date.now()

      const cacLanTrongCuaSo = (this.lanGoi.get(khoa) ?? []).filter((thoiDiem) => bayGio - thoiDiem < CUA_SO_MS)
      if (cacLanTrongCuaSo.length >= soLanToiDa) {
        this.lanGoi.set(khoa, cacLanTrongCuaSo)
        throw new HttpException(thongBao, HttpStatus.TOO_MANY_REQUESTS)
      }
      cacLanTrongCuaSo.push(bayGio)
      this.lanGoi.set(khoa, cacLanTrongCuaSo)

      if (this.lanGoi.size > SO_NGUOI_TOI_DA_TRONG_BO_NHO) {
        for (const [ip, cacLan] of this.lanGoi) {
          if (cacLan.every((thoiDiem) => bayGio - thoiDiem >= CUA_SO_MS)) this.lanGoi.delete(ip)
        }
      }
      return true
    }
  }
  return mixin(GioiHanTanSuatGuard)
}
