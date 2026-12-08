import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { NhaSanXuatService } from './nha-san-xuat.service';
import { TaoNhaSanXuatDTO } from './dto/tao-nha-san-xuat.dto';
import { CapNhatNhaSanXuatDTO } from './dto/cap-nhat-nha-san-xuat.dto';
import { ChiAdmin } from '../../common/decorators/admin.decorator';
import { ChiNhanVien } from '../../common/decorators/nhan-vien.decorator';
import { ViTri } from '../../common/enums/vi-tri.enum';

@Controller('nha-san-xuat')
export class NhaSanXuatController {
    constructor(private readonly nhaSanXuatService: NhaSanXuatService) { }

    @Get()
    @ChiNhanVien(ViTri.BAN_HANG, ViTri.KY_THUAT, ViTri.KHO)
    timTatCa() {
        return this.nhaSanXuatService.timTatCa()
    }

    @Post()
    @ChiAdmin()
    taoNhaSanXuat(@Body() dto: TaoNhaSanXuatDTO) {
        return this.nhaSanXuatService.taoNhaSanXuat(dto)
    }

    @Patch(':id')
    @ChiAdmin()
    capNhatNhaSanXuat(@Param('id', ParseIntPipe) id: number, @Body() dto: CapNhatNhaSanXuatDTO) {
        return this.nhaSanXuatService.capNhatNhaSanXuat(id, dto)
    }

    @Delete(':id')
    @ChiAdmin()
    xoaNhaSanXuat(@Param('id', ParseIntPipe) id: number) {
        return this.nhaSanXuatService.xoaNhaSanXuat(id)
    }
}
