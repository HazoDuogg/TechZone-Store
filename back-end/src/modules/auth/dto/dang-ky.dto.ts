import { IsEmail, IsNotEmpty, IsString, Length } from "class-validator";
import { LaSoDienThoai } from '../../../common/validators/la-so-dien-thoai';

export class DangKyDTO {
    @IsEmail()
    email: string

    @IsString()
    @Length(6, 100)
    password: string

    @IsString()
    @IsNotEmpty()
    hoTen: string

    @LaSoDienThoai()
    soDienThoai: string
}