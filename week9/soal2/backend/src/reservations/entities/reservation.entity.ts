export type Room = 'R1' | 'R2';

export class Reservation {
  id: string;
  room: Room;
  startAt: string;
  endAt: string;
  createdAt: string;
}
