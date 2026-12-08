import { Transform } from 'class-transformer';
import { Matches } from 'class-validator';
import { LaSoDienThoai } from '../../../common/validators/la-so-dien-thoai';

export class TheoDoiBaoHanhDTO {
    @Transform(({ value }) => (typeof value === 'string' ? value.trim().toUpperCase() : value))
    @Matches(/^BH-\d{4,10}$/, { message: 'Mã phiếu phải có dạng BH-0001' })
    ma: string

    @LaSoDienThoai()
    soDienThoai: string
}
