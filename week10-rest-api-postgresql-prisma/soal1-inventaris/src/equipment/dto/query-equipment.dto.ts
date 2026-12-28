import { IsEnum, IsOptional } from 'class-validator';
import { EquipmentCategory } from '@prisma/client';

export class QueryEquipmentDto {
  @IsOptional()
  @IsEnum(EquipmentCategory, { message: 'category harus audio, video, atau lighting' })
  category?: EquipmentCategory;
}
