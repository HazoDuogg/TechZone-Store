import { Transform } from 'class-transformer';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import { LaSoDienThoai } from '../../../common/validators/la-so-dien-thoai';

const caiTrim = ({ value }: { value: unknown }) => (typeof value === 'string' ? value.trim() : value)

export class CapNhatHoSoDTO {
    @IsOptional()
    @IsString()
    @Transform(caiTrim)
    @IsNotEmpty({ message: 'Họ tên không được để trống' })
    @MaxLength(100)
    hoTen?: string

    @IsOptional()
    @LaSoDienThoai()
    soDienThoai?: string
}
