import { CanActivate, ExecutionContext, HttpException, HttpStatus, Injectable } from '@nestjs/common';
import type { Request } from 'express';

const CUA_SO_MS = 10 * 60 * 1000
const SO_LAN_TOI_DA = 20
const SO_NGUOI_TOI_DA_TRONG_BO_NHO = 5000

@Injectable()
export class GioiHanTroChuyenGuard implements CanActivate {
  private readonly lanGoi = new Map<string, number[]>()

  canActivate(context: ExecutionContext): boolean {
    const yeuCau = context.switchToHttp().getRequest<Request>()
    const khoa = yeuCau.ip ?? 'khong-ro'
    const bayGio = Date.now()

    const cacLanTrongCuaSo = (this.lanGoi.get(khoa) ?? []).filter((thoiDiem) => bayGio - thoiDiem < CUA_SO_MS)
    if (cacLanTrongCuaSo.length >= SO_LAN_TOI_DA) {
      this.lanGoi.set(khoa, cacLanTrongCuaSo)
      throw new HttpException('Bạn hỏi hơi nhanh, hãy thử lại sau ít phút', HttpStatus.TOO_MANY_REQUESTS)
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
