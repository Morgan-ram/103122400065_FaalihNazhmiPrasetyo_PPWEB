import { IsEnum, IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';
import { EquipmentCategory } from '@prisma/client';

export class CreateEquipmentDto {
  @IsString()
  @IsNotEmpty()
  code: string;

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEnum(EquipmentCategory)
  category: EquipmentCategory;

  // Opsional: jika tidak dikirim, database memberi nilai default 0.
  @IsOptional()
  @IsInt({ message: 'stock harus berupa bilangan bulat' })
  @Min(0, { message: 'stock tidak boleh negatif' })
  stock?: number;
}
