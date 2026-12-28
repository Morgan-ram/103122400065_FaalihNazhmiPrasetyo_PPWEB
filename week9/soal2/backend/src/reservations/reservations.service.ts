import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { randomUUID } from 'crypto';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { Reservation } from './entities/reservation.entity';

@Injectable()
export class ReservationsService {
  private readonly reservations: Reservation[] = [];

  create(data: CreateReservationDto): Reservation {
    const requestedStart = Date.parse(data.startAt);
    const requestedEnd = Date.parse(data.endAt);

    const overlaps = this.reservations.some((reservation) => {
      if (reservation.room !== data.room) {
        return false;
      }

      const existingStart = Date.parse(reservation.startAt);
      const existingEnd = Date.parse(reservation.endAt);

      // Dua interval bertumpang tindih jika awal slot baru sebelum akhir lama
      // dan akhir slot baru sesudah awal lama. Batas yang bersentuhan diperbolehkan.
      return requestedStart < existingEnd && requestedEnd > existingStart;
    });

    if (overlaps) {
      throw new ConflictException(
        `Ruang ${data.room} sudah memiliki reservasi pada rentang waktu tersebut`,
      );
    }

    const reservation: Reservation = {
      id: randomUUID(),
      room: data.room as 'R1' | 'R2',
      startAt: new Date(requestedStart).toISOString(),
      endAt: new Date(requestedEnd).toISOString(),
      createdAt: new Date().toISOString(),
    };

    this.reservations.push(reservation);
    return reservation;
  }

  findOne(id: string): Reservation {
    const reservation = this.reservations.find((item) => item.id === id);
    if (!reservation) {
      throw new NotFoundException(
        `Reservasi dengan id ${id} tidak ditemukan`,
      );
    }
    return reservation;
  }
}
