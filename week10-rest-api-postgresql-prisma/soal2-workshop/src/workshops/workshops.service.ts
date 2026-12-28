import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRegistrationDto } from '../registrations/dto/create-registration.dto';

@Injectable()
export class WorkshopsService {
  constructor(private readonly prisma: PrismaService) {}

  async register(workshopId: string, dto: CreateRegistrationDto) {
    const workshop = await this.prisma.workshop.findUnique({
      where: { id: workshopId },
      select: { id: true },
    });
    if (!workshop) {
      throw new NotFoundException('Workshop tidak ditemukan');
    }

    try {
      return await this.prisma.registration.create({
        data: {
          workshopId,
          participantEmail: dto.participantEmail,
        },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new ConflictException('Email sudah terdaftar pada workshop ini');
        }
        if (error.code === 'P2003') {
          throw new NotFoundException('Workshop tidak ditemukan');
        }
      }
      throw error;
    }
  }
}
