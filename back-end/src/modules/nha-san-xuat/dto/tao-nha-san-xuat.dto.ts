import { Transform } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsOptional, IsString, Matches, MaxLength } from 'class-validator';

const chuoiRongThanhNull = ({ value }: { value: unknown }) => (typeof value === 'string' && value.trim() === '' ? null : value)
const chiGiuChuSo = ({ value }: { value: unknown }) => (typeof value === 'string' ? (value.replace(/[\s.\-()]/g, '') || null) : value)

export class TaoNhaSanXuatDTO {
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
    ten: string

    @IsOptional()
    @Transform(chiGiuChuSo)
    @Matches(/^[0-9]{8,15}$/, { message: 'Số điện thoại phải gồm 8 đến 15 chữ số' })
    soDienThoai?: string | null

    @IsOptional()
    @Transform(chuoiRongThanhNull)
    @IsEmail()
    @MaxLength(100)
    email?: string | null
}
