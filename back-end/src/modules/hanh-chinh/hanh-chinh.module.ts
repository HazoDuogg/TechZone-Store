import { Module } from '@nestjs/common';
import { HanhChinhController } from './hanh-chinh.controller';

@Module({
    controllers: [HanhChinhController],
})
export class HanhChinhModule { }
