import { ConflictException, Injectable } from '@nestjs/common';
import { Prisma, EquipmentCategory } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEquipmentDto } from './dto/create-equipment.dto';

@Injectable()
export class EquipmentService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateEquipmentDto) {
    try {
      return await this.prisma.equipment.create({
        data: {
          code: dto.code,
          name: dto.name,
          category: dto.category,
          ...(dto.stock !== undefined ? { stock: dto.stock } : {}),
        },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new ConflictException('code sudah digunakan');
      }
      throw error;
    }
  }

  findAll(category?: EquipmentCategory) {
    return this.prisma.equipment.findMany({
      where: category ? { category } : {},
      orderBy: { createdAt: 'desc' },
    });
  }
}
