import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateRegistrationDto {
  @IsString()
  @IsNotEmpty()
  @IsEmail({}, { message: 'participantEmail harus berupa email yang valid' })
  participantEmail: string;
}
