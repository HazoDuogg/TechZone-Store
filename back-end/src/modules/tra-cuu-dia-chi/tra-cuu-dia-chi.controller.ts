import { Controller, Get, NotFoundException, Query, UseGuards } from '@nestjs/common';
import { PHUONG_XA_THEO_TINH } from '../../common/data/don-vi-hanh-chinh';
import { GioiHanTanSuat } from '../../common/guards/gioi-han-tan-suat.guard';
import { BanDoService } from './ban-do.service';
import { GoiYDiaChiDTO } from './dto/goi-y-dia-chi.dto';

@Controller('tra-cuu-dia-chi')
export class TraCuuDiaChiController {
    constructor(private readonly banDoService: BanDoService) { }

    @Get('tinh-thanh')
    timTinhThanh() {
        return Object.keys(PHUONG_XA_THEO_TINH).sort((a, b) => a.localeCompare(b, 'vi'))
    }

    @Get('phuong-xa')
    timPhuongXa(@Query('tinhThanh') tinhThanh: string) {
        if (typeof tinhThanh !== 'string' || !Object.hasOwn(PHUONG_XA_THEO_TINH, tinhThanh)) {
            throw new NotFoundException('Không tìm thấy tỉnh/thành phố')
        }
        return [...PHUONG_XA_THEO_TINH[tinhThanh]].sort((a, b) => a.localeCompare(b, 'vi'))
    }

    @Get('goi-y')
    @UseGuards(GioiHanTanSuat(100, 'Bạn thao tác hơi nhanh, hãy thử lại sau ít phút'))
    goiYDiaChi(@Query() dto: GoiYDiaChiDTO) {
        return this.banDoService.goiYDiaChi(dto)
    }
}
