import { PartialType } from '@nestjs/mapped-types';
import { Transform } from 'class-transformer';
import { IsBoolean, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import { LaSoDienThoai } from '../../../common/validators/la-so-dien-thoai';
import { LaDiaChiChiTiet, LaPhuongXa, LaTinhThanh } from '../../../common/validators/la-dia-chi';

const caiTrim = ({ value }: { value: unknown }) => (typeof value === 'string' ? value.trim() : value)

export class LuuDiaChiDTO {
    @IsString()
    @Transform(caiTrim)
    @IsNotEmpty({ message: 'Vui lòng nhập tên người nhận' })
    @MaxLength(100)
    tenNguoiNhan: string

    @LaSoDienThoai()
    soDienThoai: string

    @LaTinhThanh()
    tinhThanh: string

    @LaPhuongXa('tinhThanh')
    phuongXa: string

    @LaDiaChiChiTiet()
    diaChiChiTiet: string

    @IsOptional()
    @IsBoolean()
    macDinh?: boolean
}

export class CapNhatDiaChiDTO extends PartialType(LuuDiaChiDTO) { }
