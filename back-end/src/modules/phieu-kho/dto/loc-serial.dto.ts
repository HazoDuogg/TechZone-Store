import { Transform } from 'class-transformer';
import { IsOptional, IsString, MaxLength } from 'class-validator';
import { PhanTrangDTO } from '../../../common/dto/phan-trang.dto';

export class LocSerialDTO extends PhanTrangDTO {
    @IsOptional()
    @IsString()
    @MaxLength(50)
    @Transform(({ value }) => (typeof value === 'string' ? value.trim().toUpperCase() : value))
    query?: string
}
