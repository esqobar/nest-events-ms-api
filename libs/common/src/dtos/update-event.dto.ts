import { PartialType } from '@nestjs/mapped-types';
import { CreateEventDto } from '@app/common/dtos/create-event.dto';

export class UpdateEventDto extends PartialType(CreateEventDto) {}