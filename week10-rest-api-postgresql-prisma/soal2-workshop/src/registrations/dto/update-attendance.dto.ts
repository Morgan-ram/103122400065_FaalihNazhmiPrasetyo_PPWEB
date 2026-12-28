import { IsEnum } from 'class-validator';
import { Attendance } from '@prisma/client';

export class UpdateAttendanceDto {
  @IsEnum(Attendance, { message: 'attendance harus pending, hadir, atau absen' })
  attendance: Attendance;
}
