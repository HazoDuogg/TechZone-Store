import { PartialType } from '@nestjs/mapped-types';
import { TaoNhaSanXuatDTO } from './tao-nha-san-xuat.dto';

export class CapNhatNhaSanXuatDTO extends PartialType(TaoNhaSanXuatDTO) { }
