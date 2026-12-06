import { applyDecorators } from '@nestjs/common';
import { Transform } from 'class-transformer';
import { Matches } from 'class-validator';

export const MAU_SO_DIEN_THOAI = /^0[35789][0-9]{8}$/

const chuanHoa = ({ value }: { value: unknown }) => (typeof value === 'string' ? value.replace(/[\s.\-()]/g, '').replace(/^\+?84/, '0') : value)

export const LaSoDienThoai = () => applyDecorators(
    Transform(chuanHoa),
    Matches(MAU_SO_DIEN_THOAI, { message: 'Số điện thoại phải gồm 10 số và bắt đầu bằng 03, 05, 07, 08 hoặc 09' }),
)
