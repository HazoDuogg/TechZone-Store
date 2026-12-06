import { applyDecorators } from '@nestjs/common';
import { Transform } from 'class-transformer';
import { IsIn, IsNotEmpty, IsString, MaxLength, registerDecorator } from 'class-validator';
import { PHUONG_XA_THEO_TINH } from '../data/don-vi-hanh-chinh';

const DO_DAI_TOI_DA_CHI_TIET = 150
const DO_DAI_TOI_THIEU_CHI_TIET = 5
const TU_KHOA_VI_TRI = new Set(['đường', 'phố', 'ngõ', 'ngách', 'hẻm', 'kiệt', 'thôn', 'xóm', 'ấp', 'khu', 'tổ', 'khối', 'chung', 'tòa', 'kdc', 'kđt', 'lộ'])

const gonKhoangTrang = ({ value }: { value: unknown }) => (typeof value === 'string' ? value.trim().replace(/\s+/g, ' ') : value)

const taoRangBuoc = (ten: string, kiemTra: (giaTri: unknown, doiTuong: Record<string, unknown>) => boolean, message: string): PropertyDecorator =>
    (doiTuong, tenThuocTinh) => registerDecorator({
        name: ten,
        target: doiTuong.constructor,
        propertyName: String(tenThuocTinh),
        validator: {
            validate: (giaTri, args) => kiemTra(giaTri, args?.object as Record<string, unknown>),
            defaultMessage: () => message,
        },
    })

const coDuThongTinViTri = (diaChi: string) => {
    const cacTu = diaChi.toLowerCase().split(/[\s,.]+/).filter(Boolean)
    return diaChi.length >= DO_DAI_TOI_THIEU_CHI_TIET && cacTu.length >= 2 && /\p{L}/u.test(diaChi) && (/[0-9]/.test(diaChi) || cacTu.some((tu) => TU_KHOA_VI_TRI.has(tu)))
}

export const LaTinhThanh = () => applyDecorators(
    Transform(gonKhoangTrang),
    IsIn(Object.keys(PHUONG_XA_THEO_TINH), { message: 'Tỉnh/thành phố không tồn tại' }),
)

export const LaPhuongXa = (truongTinhThanh: string) => applyDecorators(
    Transform(gonKhoangTrang),
    taoRangBuoc(
        'laPhuongXa',
        (giaTri, doiTuong) => {
            const tinhThanh = doiTuong[truongTinhThanh]
            return typeof giaTri === 'string' && typeof tinhThanh === 'string' && Object.hasOwn(PHUONG_XA_THEO_TINH, tinhThanh) && PHUONG_XA_THEO_TINH[tinhThanh].includes(giaTri)
        },
        'Phường/xã không thuộc tỉnh/thành phố đã chọn',
    ),
)

export const LaDiaChiChiTiet = () => applyDecorators(
    Transform(gonKhoangTrang),
    IsString(),
    IsNotEmpty({ message: 'Vui lòng nhập địa chỉ chi tiết' }),
    MaxLength(DO_DAI_TOI_DA_CHI_TIET),
    taoRangBuoc('laDiaChiChiTiet', (giaTri) => typeof giaTri === 'string' && coDuThongTinViTri(giaTri), '\nĐịa chỉ chi tiết cần có số nhà và tên đường (hoặc thôn, xóm, ấp...) để giao hàng'),
)
