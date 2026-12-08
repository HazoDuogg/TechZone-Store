import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, type Relation } from "typeorm";
import { ChiTietSanPham } from "../../san-pham/entities/chi-tiet-san-pham.entities";
import { NhanVien } from "../../nhan-vien/entities/nhan-vien.entities";
import { ChiTietDonHang } from "../../don-hang/entities/chi-tiet-don-hang.entities";
import { TrangThaiBaoHanh } from "../../../common/enums/trang-thai-bao-hanh.enum";
import { HuongXuLyBaoHanh } from "../../../common/enums/huong-xu-ly-bao-hanh.enum";

@Entity('bao_hanh')
export class BaoHanh {
    @PrimaryGeneratedColumn({ name: 'id', type: 'int', unsigned: true })
    id: number

    @ManyToOne(() => ChiTietSanPham)
    @JoinColumn({ name: 'id_chi_tiet_san_pham' })
    chiTietSanPham: Relation<ChiTietSanPham>

    @ManyToOne(() => ChiTietDonHang, { nullable: true })
    @JoinColumn({ name: 'id_chi_tiet_don_hang' })
    chiTietDonHang: Relation<ChiTietDonHang> | null

    @ManyToOne(() => NhanVien, { nullable: true })
    @JoinColumn({ name: 'id_nhan_vien' })
    nhanVien: Relation<NhanVien> | null

    @Column({ name: 'mo_ta_loi', type: 'varchar', length: 500 })
    moTaLoi: string

    @Column({
        name: 'trang_thai', type: 'enum',
        enum: TrangThaiBaoHanh, default: TrangThaiBaoHanh.TIEP_NHAN
    })
    trangThai: TrangThaiBaoHanh

    @Column({ name: 'ket_qua', type: 'varchar', length: 500, nullable: true })
    ketQua: string | null

    @Column({ name: 'huong_xu_ly', type: 'enum', enum: HuongXuLyBaoHanh, nullable: true })
    huongXuLy: HuongXuLyBaoHanh | null

    @CreateDateColumn({ name: 'ngay_tiep_nhan' })
    ngayTiepNhan: Date

    @Column({ name: 'ngay_hen_tra', type: 'date', nullable: true })
    ngayHenTra: string | null

    @Column({ name: 'ngay_hoan_thanh', type: 'datetime', nullable: true })
    ngayHoanThanh: Date | null
}
