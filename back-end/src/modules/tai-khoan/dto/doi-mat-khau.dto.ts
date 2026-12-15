import { IsString, Length } from 'class-validator';

export class DoiMatKhauDTO {
    @IsString()
    @Length(1, 100, { message: 'Vui lòng nhập mật khẩu hiện tại' })
    matKhauHienTai: string

    @IsString()
    @Length(6, 100, { message: 'Mật khẩu mới phải từ 6 đến 100 ký tự' })
    matKhauMoi: string
}
