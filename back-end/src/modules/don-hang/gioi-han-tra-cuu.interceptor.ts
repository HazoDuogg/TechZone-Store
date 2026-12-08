import { CallHandler, ExecutionContext, HttpException, HttpStatus, Injectable, NestInterceptor, NotFoundException } from '@nestjs/common';
import type { Request } from 'express';
import { tap } from 'rxjs';

const CUA_SO_MS = 10 * 60 * 1000
const SO_LAN_SAI_TOI_DA = 10

@Injectable()
export class GioiHanTraCuuInterceptor implements NestInterceptor {
  private readonly lanSai = new Map<string, number[]>()

  intercept(context: ExecutionContext, next: CallHandler) {
    const khoa = context.switchToHttp().getRequest<Request>().ip ?? 'khong-ro'
    const cacLanSai = (this.lanSai.get(khoa) ?? []).filter((thoiDiem) => Date.now() - thoiDiem < CUA_SO_MS)
    if (cacLanSai.length >= SO_LAN_SAI_TOI_DA) {
      throw new HttpException('Bạn tra cứu sai quá nhiều lần, hãy thử lại sau ít phút', HttpStatus.TOO_MANY_REQUESTS)
    }

    return next.handle().pipe(tap({
      error: (loi) => {
        if (loi instanceof NotFoundException) this.lanSai.set(khoa, [...cacLanSai, Date.now()])
      },
    }))
  }
}
