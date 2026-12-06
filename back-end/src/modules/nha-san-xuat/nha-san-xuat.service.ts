import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NhaSanXuat } from './entities/nha-san-xuat.entities';
import { SanPham } from '../san-pham/entities/san-pham.entities';
import { TaoNhaSanXuatDTO } from './dto/tao-nha-san-xuat.dto';
import { CapNhatNhaSanXuatDTO } from './dto/cap-nhat-nha-san-xuat.dto';
import { boGiaTriUndefined } from '../../common/utils/bo-gia-tri-undefined';

@Injectable()
export class NhaSanXuatService {
    constructor(@InjectRepository(NhaSanXuat) private readonly nhaSanXuatRepo: Repository<NhaSanXuat>) { }

    async timTatCa() {
        const dong = await this.nhaSanXuatRepo.createQueryBuilder('n')
            .leftJoin(SanPham, 'sp', "sp.id_nha_san_xuat = n.id AND sp.trang_thai <> 'da_xoa'")
            .select('n.id', 'id')
            .addSelect('n.ten', 'ten')
            .addSelect('n.so_dien_thoai', 'soDienThoai')
            .addSelect('n.email', 'email')
            .addSelect('COUNT(sp.id)', 'soSanPham')
            .groupBy('n.id')
            .orderBy('n.ten', 'ASC')
            .getRawMany<{ id: number; ten: string; soDienThoai: string | null; email: string | null; soSanPham: string }>()

        return dong.map((n) => ({ ...n, soSanPham: Number(n.soSanPham) }))
    }

    async taoNhaSanXuat(dto: TaoNhaSanXuatDTO) {
        try {
            const nhaSanXuat = await this.nhaSanXuatRepo.save({ ten: dto.ten, soDienThoai: dto.soDienThoai ?? null, email: dto.email ?? null })
            return { id: nhaSanXuat.id, ten: nhaSanXuat.ten, soDienThoai: nhaSanXuat.soDienThoai, email: nhaSanXuat.email, soSanPham: 0 }
        } catch (error) {
            this.baoLoiTrungTen(error)
            throw error
        }
    }

    async capNhatNhaSanXuat(id: number, dto: CapNhatNhaSanXuatDTO) {
        const nhaSanXuat = await this.timTheoId(id)
        Object.assign(nhaSanXuat, boGiaTriUndefined(dto))
        try {
            return await this.nhaSanXuatRepo.save(nhaSanXuat)
        } catch (error) {
            this.baoLoiTrungTen(error)
            throw error
        }
    }

    async xoaNhaSanXuat(id: number) {
        await this.timTheoId(id)
        try {
            await this.nhaSanXuatRepo.delete(id)
        } catch (error) {
            if ((error as { code?: string }).code === 'ER_ROW_IS_REFERENCED_2') {
                throw new ConflictException('Nhà sản xuất đang được dùng cho sản phẩm hoặc phiếu nhập, không xóa được')
            }
            throw error
        }
        return { id }
    }

    private async timTheoId(id: number) {
        const nhaSanXuat = await this.nhaSanXuatRepo.findOneBy({ id })
        if (!nhaSanXuat) {
            throw new NotFoundException('Không tìm thấy nhà sản xuất')
        }
        return nhaSanXuat
    }

    private baoLoiTrungTen(error: unknown) {
        if ((error as { code?: string }).code === 'ER_DUP_ENTRY') {
            throw new ConflictException('Tên nhà sản xuất đã tồn tại')
        }
    }
}
