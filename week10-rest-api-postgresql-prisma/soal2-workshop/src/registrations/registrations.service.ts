import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, Attendance } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateAttendanceDto } from './dto/update-attendance.dto';

@Injectable()
export class RegistrationsService {
  constructor(private readonly prisma: PrismaService) {}

  async updateAttendance(id: string, dto: UpdateAttendanceDto) {
    try {
      // Hanya attendance yang diubah; email dan workshopId tetap dipertahankan.
      return await this.prisma.registration.update({
        where: { id },
        data: { attendance: dto.attendance as Attendance },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
        throw new NotFoundException('Registration tidak ditemukan');
      }
      throw error;
    }
  }

  async remove(id: string): Promise<void> {
    try {
      await this.prisma.registration.delete({ where: { id } });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
        throw new NotFoundException('Registration tidak ditemukan');
      }
      throw error;
    }
  }
}
