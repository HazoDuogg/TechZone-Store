import { PickType } from '@nestjs/mapped-types';
import { DatHangDTO } from './tao-don-hang.dto';

export class SuaGiaoHangDTO extends PickType(DatHangDTO, ['tenNguoiNhan', 'soDienThoai', 'tinhThanh', 'phuongXa', 'diaChiChiTiet']) { }
