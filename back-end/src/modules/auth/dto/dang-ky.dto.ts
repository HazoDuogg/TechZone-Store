import { IsEmail, IsNotEmpty, IsString, Length } from "class-validator";
import { LaSoDienThoai } from '../../../common/validators/la-so-dien-thoai';

export class DangKyDTO {
    @IsEmail({}, { message: 'Email không đúng định dạng' })
    email: string

    @IsString()
    @Length(6, 100, { message: 'Mật khẩu phải từ 6 đến 100 ký tự' })
    password: string

    @IsString()
    @IsNotEmpty({ message: 'Vui lòng nhập họ tên' })
    hoTen: string

    @LaSoDienThoai()
    soDienThoai: string
}