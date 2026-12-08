import { Transform } from 'class-transformer';
import { IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';
import { TrangThaiBaoHanh } from '../../../common/enums/trang-thai-bao-hanh.enum';
import { HuongXuLyBaoHanh } from '../../../common/enums/huong-xu-ly-bao-hanh.enum';
import { LaNgay } from '../../../common/validators/la-ngay';

export class CapNhatBaoHanhDTO {
    @IsEnum(TrangThaiBaoHanh)
    trangThai: TrangThaiBaoHanh

    @IsOptional()
    @IsEnum(HuongXuLyBaoHanh)
    huongXuLy?: HuongXuLyBaoHanh

    @IsOptional()
    @IsString()
    @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
    @MaxLength(450)
    ketQua?: string

    @IsOptional()
    @LaNgay('Ngày hẹn trả')
    ngayHenTra?: string
}
