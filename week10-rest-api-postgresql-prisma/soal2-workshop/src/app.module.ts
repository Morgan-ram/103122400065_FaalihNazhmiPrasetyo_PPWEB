import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { WorkshopsModule } from './workshops/workshops.module';
import { RegistrationsModule } from './registrations/registrations.module';

@Module({
  imports: [PrismaModule, WorkshopsModule, RegistrationsModule],
})
export class AppModule {}
