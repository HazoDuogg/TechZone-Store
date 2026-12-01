import { Transform, Type } from 'class-transformer';
import { ArrayMaxSize, ArrayMinSize, IsArray, IsIn, IsString, Length, ValidateNested } from 'class-validator';

export const CAC_VAI_TRO_TRO_CHUYEN = ['nguoi_dung', 'tro_ly'] as const

export type VaiTroTroChuyen = (typeof CAC_VAI_TRO_TRO_CHUYEN)[number]

export class LuotTroChuyenDTO {
    @IsIn(CAC_VAI_TRO_TRO_CHUYEN)
    vaiTro: VaiTroTroChuyen

    @IsString()
    @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
    @Length(1, 4000)
    noiDung: string
}

export class TroChuyenDTO {
    @IsArray()
    @ArrayMinSize(1)
    @ArrayMaxSize(20)
    @ValidateNested({ each: true })
    @Type(() => LuotTroChuyenDTO)
    cacLuot: LuotTroChuyenDTO[]
}
