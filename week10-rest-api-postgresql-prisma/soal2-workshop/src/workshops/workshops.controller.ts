import { Controller, Param, Post, Body } from '@nestjs/common';
import { WorkshopsService } from './workshops.service';
import { CreateRegistrationDto } from '../registrations/dto/create-registration.dto';

@Controller('workshops')
export class WorkshopsController {
  constructor(private readonly workshopsService: WorkshopsService) {}

  @Post(':workshopId/registrations')
  register(
    @Param('workshopId') workshopId: string,
    @Body() dto: CreateRegistrationDto,
  ) {
    return this.workshopsService.register(workshopId, dto);
  }
}
