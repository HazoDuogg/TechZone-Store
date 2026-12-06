import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NhaSanXuat } from './entities/nha-san-xuat.entities';
import { NhaSanXuatController } from './nha-san-xuat.controller';
import { NhaSanXuatService } from './nha-san-xuat.service';

@Module({
    imports: [TypeOrmModule.forFeature([NhaSanXuat])],
    controllers: [NhaSanXuatController],
    providers: [NhaSanXuatService],
})
export class NhaSanXuatModule { }
