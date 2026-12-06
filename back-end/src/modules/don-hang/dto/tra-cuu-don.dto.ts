import { IsOptional } from 'class-validator';
import { LaSoDienThoai } from '../../../common/validators/la-so-dien-thoai';
import { LaMaDon } from '../../../common/validators/la-ma-don';

export class TraCuuDonDTO {
    @LaMaDon()
    ma: string

    @IsOptional()
    @LaSoDienThoai()
    soDienThoai?: string
}

export class HuyDonDTO {
    @IsOptional()
    @LaSoDienThoai()
    soDienThoai?: string
}
