import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('nha_san_xuat')
export class NhaSanXuat {
    @PrimaryGeneratedColumn({ name: 'id', type: 'int', unsigned: true })
    id: number

    @Column({ name: 'ten', type: 'varchar', length: 100, unique: true })
    ten: string

    @Column({ name: 'so_dien_thoai', type: 'varchar', length: 15, nullable: true })
    soDienThoai: string | null

    @Column({ name: 'email', type: 'varchar', length: 100, nullable: true })
    email: string | null
}
