import { applyDecorators } from '@nestjs/common';
import { IsDateString, Matches } from 'class-validator';

export const LaNgay = (ten: string) => applyDecorators(
    Matches(/^\d{4}-\d{2}-\d{2}$/, { message: `${ten} phải có dạng năm-tháng-ngày` }),
    IsDateString({ strict: true }, { message: `${ten} không phải ngày hợp lệ` }),
)
