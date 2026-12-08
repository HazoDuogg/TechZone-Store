import { Transform } from "class-transformer";
import { IsEmail, IsEnum, IsNotEmpty, IsString, Length } from "class-validator";
import { LaSoDienThoai } from "../../../common/validators/la-so-dien-thoai";
import { ViTri } from "../../../common/enums/vi-tri.enum";

export class TaoNhanVienDTO {
    @Transform(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
    @IsEmail()
    email: string

    @IsString()
    @Length(6, 100, { message: 'Mật khẩu phải từ 6 đến 100 ký tự' })
    password: string

    @IsString()
    @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
    @IsNotEmpty({ message: 'Họ tên không được để trống' })
    hoTen: string

    @LaSoDienThoai()
    soDienThoai: string

    @IsEnum(ViTri)
    viTri: ViTri
}