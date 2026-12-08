import { Module } from '@nestjs/common';
import { BanDoService } from './ban-do.service';
import { TraCuuDiaChiController } from './tra-cuu-dia-chi.controller';

@Module({
    controllers: [TraCuuDiaChiController],
    providers: [BanDoService],
    exports: [BanDoService],
})
export class TraCuuDiaChiModule { }
