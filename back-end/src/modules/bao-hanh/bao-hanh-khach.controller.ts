import { Body, Controller, Get, HttpCode, Post, Query, Req, UseGuards } from '@nestjs/common';
import { BaoHanhService } from './bao-hanh.service';
import { TheoDoiBaoHanhDTO } from './dto/theo-doi-bao-hanh.dto';
import { PhanTrangDTO } from '../../common/dto/phan-trang.dto';
import { ChiKhachHang } from '../../common/decorators/khach-hang.decorator';
import { GioiHanTanSuat } from '../../common/guards/gioi-han-tan-suat.guard';
import type { YeuCauDaXacThuc } from '../../common/guards/jwt-auth.guard';

@Controller('bao-hanh')
export class BaoHanhKhachController {
  constructor(private readonly baoHanhService: BaoHanhService) { }

  @Get('cua-toi')
  @ChiKhachHang()
  timCuaToi(@Query() phanTrang: PhanTrangDTO, @Req() yeuCau: YeuCauDaXacThuc) {
    return this.baoHanhService.timCuaToi(yeuCau.user!.sub, phanTrang)
  }

  @Post('theo-doi')
  @HttpCode(200)
  @UseGuards(GioiHanTanSuat(20, 'Bạn tra cứu quá nhiều lần, hãy thử lại sau ít phút'))
  theoDoi(@Body() dto: TheoDoiBaoHanhDTO) {
    return this.baoHanhService.theoDoi(dto)
  }
}
