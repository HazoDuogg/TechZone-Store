import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class DangNhapDTO {
    @IsEmail({}, { message: 'Email không đúng định dạng' })
    email: string

    @IsString()
    @IsNotEmpty({ message: 'Vui lòng nhập mật khẩu' })
    password: string
}