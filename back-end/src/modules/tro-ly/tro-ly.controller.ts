import { Body, Controller, HttpCode, Post, UseGuards } from '@nestjs/common';
import { TroLyService } from './tro-ly.service';
import { TroChuyenDTO } from './dto/tro-chuyen.dto';
import { GioiHanTroChuyenGuard } from './gioi-han-tro-chuyen.guard';

@Controller('tro-ly')
export class TroLyController {
  constructor(private readonly troLyService: TroLyService) { }

  @Post('tro-chuyen')
  @HttpCode(200)
  @UseGuards(GioiHanTroChuyenGuard)
  troChuyen(@Body() dto: TroChuyenDTO) {
    return this.troLyService.troChuyen(dto)
  }
}
