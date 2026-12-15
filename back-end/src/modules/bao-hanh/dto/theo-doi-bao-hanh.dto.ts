import { Transform } from 'class-transformer';
import { IsOptional, Matches } from 'class-validator';
import { LaSoDienThoai } from '../../../common/validators/la-so-dien-thoai';

export class TheoDoiBaoHanhDTO {
    @IsOptional()
    @Transform(({ value }) => (typeof value === 'string' ? value.trim().toUpperCase() || undefined : value))
    @Matches(/^BH-\d{4,10}$/, { message: 'Mã phiếu phải có dạng BH-0001' })
    ma?: string

    @IsOptional()
    @LaSoDienThoai()
    soDienThoai?: string
}
