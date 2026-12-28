
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { randomUUID } from 'crypto';
import { Ticket, TicketStatus } from './entities/ticket.entity';
import { CreateTicketDto } from './dto/create-ticket.dto';
import { UpdateTicketStatusDto } from './dto/update-ticket-status.dto';

@Injectable()
export class TicketsService {
  private tickets: Ticket[] = [];

  // Mengambil seluruh tiket, diurutkan dari yang paling lama
  findAll(): Ticket[] {
    return [...this.tickets].sort(
      (a, b) =>
        new Date(a.createdAt).getTime() -
        new Date(b.createdAt).getTime(),
    );
  }

  // Membuat tiket servis baru
  create(data: CreateTicketDto): Ticket {
    if (
      !data.owner?.trim() ||
      !data.bike?.trim() ||
      !data.complaint?.trim()
    ) {
      throw new BadRequestException(
        'Owner, bike, dan complaint wajib diisi.',
      );
    }

    const ticket: Ticket = {
      id: randomUUID(),
      owner: data.owner.trim(),
      bike: data.bike.trim(),
      complaint: data.complaint.trim(),
      status: 'menunggu',
      createdAt: new Date().toISOString(),
    };

    this.tickets.push(ticket);

    return ticket;
  }

  // Mengambil tiket berdasarkan ID
  findOne(id: string): Ticket {
    const ticket = this.tickets.find((item) => item.id === id);

    if (!ticket) {
      throw new NotFoundException(`Tiket dengan ID ${id} tidak ditemukan.`);
    }

    return ticket;
  }

  // Memperbarui status tiket secara berurutan
  updateStatus(
    id: string,
    data: UpdateTicketStatusDto,
  ): Ticket {
    const ticket = this.findOne(id);

    const transitions: Record<TicketStatus, TicketStatus | null> = {
      menunggu: 'dikerjakan',
      dikerjakan: 'selesai',
      selesai: null,
    };

    const nextStatus = transitions[ticket.status];

    if (!['menunggu', 'dikerjakan', 'selesai'].includes(data.status)) {
      throw new BadRequestException('Status tiket tidak valid.');
    }

    if (data.status !== nextStatus) {
      throw new ConflictException(
        `Status tidak dapat diubah dari ${ticket.status} ke ${data.status}.`,
      );
    }

    ticket.status = data.status;

    return ticket;
  }

  // Menghapus tiket berdasarkan ID
  remove(id: string): void {
    const index = this.tickets.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new NotFoundException(`Tiket dengan ID ${id} tidak ditemukan.`);
    }

    this.tickets.splice(index, 1);
  }
}
