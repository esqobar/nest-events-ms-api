import {
  Body,
  Controller,
  Headers,
  Get,
  Post,
  Param,
  ParseUUIDPipe,
  Put,
  UnauthorizedException,
} from '@nestjs/common';
import { EventsServiceService } from './events-service.service';
import { CreateEventDto, UpdateEventDto } from '@app/common';

@Controller()
export class EventsServiceController {
  constructor(private readonly eventsService: EventsServiceService) {}

  // @Post()
  // create(@Body() dto: CreateEventDto, @Headers('x-user-id') userId: string) {
  //   return this.eventsService.create(dto, userId);
  // }

  @Post()
  create(@Body() dto: CreateEventDto, @Headers('x-user-id') userId: string) {
    console.log('Events Service received userId:', userId);

    if (!userId) {
      throw new UnauthorizedException('Missing user ID');
    }

    return this.eventsService.create(dto, userId);
  }

  @Get()
  findAll() {
    return this.eventsService.findAll();
  }

  @Get('my-events')
  findMyEvents(@Headers('x-user-id') userId: string) {
    return this.eventsService.findMyEvent(userId);
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.eventsService.findOne(id);
  }

  @Put(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateEventDto,
    @Headers('x-user-id') userId: string,
    @Headers('x-user-role') userRole: string,
  ) {
    return this.eventsService.update(id, dto, userId, userRole);
  }

  @Post(':id/publish')
  publish(
    @Param('id', ParseUUIDPipe) id: string,
    @Headers('x-user-id') userId: string,
    @Headers('x-user-role') userRole: string,
  ) {
    return this.eventsService.publish(id, userId, userRole);
  }

  @Post(':id/cancel')
  cancel(
    @Param('id', ParseUUIDPipe) id: string,
    @Headers('x-user-id') userId: string,
    @Headers('x-user-role') userRole: string,
  ) {
    return this.eventsService.cancel(id, userId, userRole);
  }
}
