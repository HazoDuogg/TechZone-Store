import { LaSoDienThoai } from '../../../common/validators/la-so-dien-thoai';
import { LaMaDon } from '../../../common/validators/la-ma-don';

export class TraCuuDonDTO {
    @LaMaDon()
    ma: string
}

export class TraCuuTheoSoDienThoaiDTO {
    @LaSoDienThoai()
    soDienThoai: string
}
