import { IsString, Length } from "class-validator";

export class DatLaiMatKhauDTO {
    @IsString()
    @Length(6, 100, { message: 'Mật khẩu phải từ 6 đến 100 ký tự' })
    password: string
}