import { ArrayUnique, IsArray, IsEnum } from 'class-validator';
import { ViTri } from '../../../common/enums/vi-tri.enum';

export class CapNhatQuyenDTO {
    @IsArray()
    @ArrayUnique({ message: 'Danh sách quyền bị trùng' })
    @IsEnum(ViTri, { each: true, message: 'Quyền phải là ban_hang, ky_thuat hoặc kho' })
    quyenThem: ViTri[]
}
