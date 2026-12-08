import { Body, Controller, HttpCode, Post, UseGuards } from '@nestjs/common';
import { TroLyService } from './tro-ly.service';
import { TroChuyenDTO } from './dto/tro-chuyen.dto';
import { GioiHanTanSuat } from '../../common/guards/gioi-han-tan-suat.guard';

@Controller('tro-ly')
export class TroLyController {
  constructor(private readonly troLyService: TroLyService) { }

  @Post('tro-chuyen')
  @HttpCode(200)
  @UseGuards(GioiHanTanSuat(20, 'Bạn hỏi hơi nhanh, hãy thử lại sau ít phút'))
  troChuyen(@Body() dto: TroChuyenDTO) {
    return this.troLyService.troChuyen(dto)
  }
}
