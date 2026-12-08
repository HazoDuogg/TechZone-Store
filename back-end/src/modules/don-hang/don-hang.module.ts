import { Module } from '@nestjs/common';
import { DonHangService } from './don-hang.service';
import { DonHangController } from './don-hang.controller';
import { DonHangQuanLyController } from './don-hang-quan-ly.controller';
import { DonHangQuanLyService } from './don-hang-quan-ly.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DonHang } from './entities/don-hang.entities';
import { ChiTietDonHang } from './entities/chi-tiet-don-hang.entities';
import { ThanhToan } from './entities/thanh-toan.entities';
import { MaGiamGiaModule } from '../ma-giam-gia/ma-giam-gia.module';
import { TraCuuDiaChiModule } from '../tra-cuu-dia-chi/tra-cuu-dia-chi.module';

@Module({
  imports: [TypeOrmModule.forFeature([DonHang, ChiTietDonHang, ThanhToan]), MaGiamGiaModule, TraCuuDiaChiModule],
  controllers: [DonHangController, DonHangQuanLyController],
  providers: [DonHangService, DonHangQuanLyService],
})
export class DonHangModule { }
