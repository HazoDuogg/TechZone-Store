import { Module } from '@nestjs/common';
import { SanPhamModule } from '../san-pham/san-pham.module';
import { BuildPcModule } from '../build-pc/build-pc.module';
import { TroLyController } from './tro-ly.controller';
import { TroLyService } from './tro-ly.service';
import { GeminiClient } from './gemini.client';
import { CongCuTroLyService } from './cong-cu-tro-ly.service';
import { GioiHanTroChuyenGuard } from './gioi-han-tro-chuyen.guard';

@Module({
  imports: [SanPhamModule, BuildPcModule],
  controllers: [TroLyController],
  providers: [TroLyService, GeminiClient, CongCuTroLyService, GioiHanTroChuyenGuard],
})
export class TroLyModule { }
