import { Controller, Get, Post, Body, Param, Query, UseGuards, UseInterceptors, Req, HttpCode } from '@nestjs/common';
import { DonHangService } from './don-hang.service';
import { JwtTuyChonGuard } from '../../common/guards/jwt-tuy-chon.guard';
import { DatHangDTO, TamTinhDTO } from './dto/tao-don-hang.dto';
import type { YeuCauDaXacThuc } from '../../common/guards/jwt-auth.guard';
import { VaiTro } from '../../common/enums/vai-tro.enum';
import { ChiKhachHang } from '../../common/decorators/khach-hang.decorator';
import { LocDonCuaToiDTO } from './dto/loc-don-cua-toi.dto';
import { TraCuuDonDTO, TraCuuTheoSoDienThoaiDTO } from './dto/tra-cuu-don.dto';
import { GioiHanTraCuuInterceptor } from './gioi-han-tra-cuu.interceptor';

@Controller('don-hang')
export class DonHangController {
  constructor(private readonly donHangService: DonHangService) { }

  @Post()
  @UseGuards(JwtTuyChonGuard)
  datHang(@Body() dto: DatHangDTO, @Req() yeuCau: YeuCauDaXacThuc) {
    const idTaiKhoan = yeuCau.user?.vaiTro === VaiTro.KHACH_HANG ? yeuCau.user.sub : undefined
    return this.donHangService.datHang(dto, idTaiKhoan)
  }

  @Post('tam-tinh')
  @HttpCode(200)
  tamTinh(@Body() dto: TamTinhDTO) {
    return this.donHangService.tamTinh(dto)
  }

  @Get('cua-toi')
  @ChiKhachHang()
  timCuaToi(@Query() loc: LocDonCuaToiDTO, @Req() yeuCau: YeuCauDaXacThuc) {
    return this.donHangService.timCuaToi(yeuCau.user!.sub, loc)
  }

  @Get('cua-toi/:ma')
  @ChiKhachHang()
  xemCuaToi(@Param('ma') ma: string, @Req() yeuCau: YeuCauDaXacThuc) {
    return this.donHangService.xemCuaToi(yeuCau.user!.sub, ma)
  }

  @Post('tra-cuu')
  @HttpCode(200)
  @UseGuards(JwtTuyChonGuard)
  @UseInterceptors(GioiHanTraCuuInterceptor)
  traCuu(@Body() dto: TraCuuDonDTO, @Req() yeuCau: YeuCauDaXacThuc) {
    return this.donHangService.traCuu(dto.ma, yeuCau.user)
  }

  @Post('tra-cuu/so-dien-thoai')
  @HttpCode(200)
  @UseInterceptors(GioiHanTraCuuInterceptor)
  traCuuTheoSoDienThoai(@Body() dto: TraCuuTheoSoDienThoaiDTO) {
    return this.donHangService.traCuuTheoSoDienThoai(dto.soDienThoai)
  }

  @Post(':ma/huy')
  @HttpCode(200)
  @UseGuards(JwtTuyChonGuard)
  @UseInterceptors(GioiHanTraCuuInterceptor)
  huyDon(@Param('ma') ma: string, @Req() yeuCau: YeuCauDaXacThuc) {
    return this.donHangService.huyDon(ma, yeuCau.user)
  }
}
