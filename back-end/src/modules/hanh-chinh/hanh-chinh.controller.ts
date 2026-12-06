import { Controller, Get, NotFoundException, Query } from '@nestjs/common';
import { PHUONG_XA_THEO_TINH } from '../../common/data/don-vi-hanh-chinh';

@Controller('hanh-chinh')
export class HanhChinhController {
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
}
