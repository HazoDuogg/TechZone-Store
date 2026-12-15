import { IsEmail } from "class-validator";

export class QuenMatKhauDTO {
    @IsEmail({}, { message: 'Email không đúng định dạng' })
    email: string
}