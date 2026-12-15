import { Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ghepDiaChi } from '../../common/utils/dinh-dang-dia-chi';
import { GoiYDiaChiDTO } from './dto/goi-y-dia-chi.dto';

const DIA_CHI_MAC_DINH = 'https://maps.vietmap.vn'
const THOI_GIAN_CHO_MS = 5_000
const SO_GOI_Y_TOI_DA = 5

export const THONG_BAO_KHONG_CO_TREN_BAN_DO = 'Địa chỉ không tìm thấy trên bản đồ, hãy chọn một địa chỉ trong gợi ý hoặc kiểm tra lại'

type KetQuaVietMap = { name: string; boundaries: { full_name: string }[] }

const chuanHoa = (chuoi: string) => ` ${chuoi.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/đ/g, 'd').replace(/[^a-z0-9/]+/g, ' ').replace(/\bduong\b ?/g, '').trim()} `
const coSo = (chuoi: string) => /[0-9]/.test(chuoi)

const chungTu = (daNhap: string, tenTimDuoc: string) => {
    const ten = chuanHoa(tenTimDuoc)
    return chuanHoa(daNhap).split(' ').some((tu) => tu.length > 1 && !coSo(tu) && ten.includes(` ${tu}`))
}

const khopDiaChi = (daNhap: string, tenTimDuoc: string) => {
    const nhap = chuanHoa(daNhap)
    const ten = chuanHoa(tenTimDuoc)
    return nhap.includes(ten) && (coSo(ten) || !coSo(nhap))
}

@Injectable()
export class BanDoService {
    private readonly logger = new Logger(BanDoService.name)

    constructor(private readonly config: ConfigService) { }

    async goiYDiaChi({ tuKhoa, phuongXa, tinhThanh }: GoiYDiaChiDTO) {
        const ketQua = await this.goiVietMap(ghepDiaChi({ diaChiChiTiet: tuKhoa, phuongXa, tinhThanh }))
        const cacTen = ketQua
            .filter((muc) => [phuongXa, tinhThanh].every((donVi) => muc.boundaries.some((b) => b.full_name === donVi)))
            .map((muc) => muc.name)
        return {
            timThay: cacTen.some((ten) => khopDiaChi(tuKhoa, ten)),
            goiY: [...new Set(cacTen.filter((ten) => chungTu(tuKhoa, ten)))].slice(0, SO_GOI_Y_TOI_DA),
        }
    }

    async khongCoTrenBanDo({ diaChiChiTiet, phuongXa, tinhThanh }: { diaChiChiTiet: string; phuongXa: string; tinhThanh: string }) {
        try {
            const { timThay } = await this.goiYDiaChi({ tuKhoa: diaChiChiTiet, phuongXa, tinhThanh })
            return !timThay
        } catch {
            return false
        }
    }

    private async goiVietMap(text: string): Promise<KetQuaVietMap[]> {
        const khoa = this.config.get<string>('VIETMAP_API_KEY')
        if (!khoa) throw new ServiceUnavailableException('Dịch vụ bản đồ chưa được cấu hình')

        const diaChi = this.config.get<string>('VIETMAP_BASE_URL') || DIA_CHI_MAC_DINH
        const thamSo = new URLSearchParams({ apikey: khoa, text, display_type: '1', layers: 'ADDRESS,STREET' })
        try {
            const phanHoi = await fetch(`${diaChi}/api/autocomplete/v4?${thamSo}`, { signal: AbortSignal.timeout(THOI_GIAN_CHO_MS) })
            if (!phanHoi.ok) throw new Error(`VietMap trả ${phanHoi.status}`)
            return await phanHoi.json() as KetQuaVietMap[]
        } catch (loi) {
            this.logger.error(loi instanceof Error ? loi.message : String(loi))
            throw new ServiceUnavailableException('Dịch vụ bản đồ đang bận')
        }
    }
}
