import { IsString, MaxLength, MinLength } from 'class-validator';
import { LaPhuongXa, LaTinhThanh } from '../../../common/validators/la-dia-chi';

export class GoiYDiaChiDTO {
    @IsString()
    @MinLength(5)
    @MaxLength(150)
    tuKhoa!: string

    @LaTinhThanh()
    tinhThanh!: string

    @LaPhuongXa('tinhThanh')
    phuongXa!: string
}
