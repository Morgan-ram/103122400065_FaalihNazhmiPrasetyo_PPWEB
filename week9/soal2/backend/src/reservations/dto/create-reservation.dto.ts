import {
  IsIn,
  IsISO8601,
  IsNotEmpty,
  IsString,
  Validate,
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
} from 'class-validator';

@ValidatorConstraint({ name: 'endAfterStart', async: false })
class EndAfterStartConstraint implements ValidatorConstraintInterface {
  validate(endAt: string, args: ValidationArguments) {
    const startAt = (args.object as CreateReservationDto).startAt;
    return (
      typeof startAt === 'string' &&
      Number.isFinite(Date.parse(startAt)) &&
      Number.isFinite(Date.parse(endAt)) &&
      Date.parse(endAt) > Date.parse(startAt)
    );
  }

  defaultMessage() {
    return 'endAt harus lebih akhir daripada startAt';
  }
}

export class CreateReservationDto {
  @IsString()
  @IsNotEmpty()
  @IsIn(['R1', 'R2'])
  room: string;

  @IsString()
  @IsISO8601({ strict: true, strictSeparator: true })
  startAt: string;

  @IsString()
  @IsISO8601({ strict: true, strictSeparator: true })
  @Validate(EndAfterStartConstraint)
  endAt: string;
}
