import { EventsService } from './events.service';
import {
  Controller,
  Get,
  UseGuards,
  Request,
  Param,
  ParseUUIDPipe,
  Post,
  Body,
  Put,
  Headers,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CreateEventDto, UpdateEventDto } from '@app/common';

@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Get()
  findAll() {
    return this.eventsService.findAll();
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('my-events')
  findMyEvents(@Request() req: { user: { userId: string } }) {
    return this.eventsService.findMyEvents(req.user.userId);
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.eventsService.findOne(id);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post()
  create(
    @Body() dto: CreateEventDto,
    @Request() req: { user: { userId: string; email: string } },
  ) {
    console.log('Authenticated user:', req.user);

    const userId = req.user.userId;

    if (!userId) {
      throw new UnauthorizedException('Authenticated user ID is missing');
    }

    return this.eventsService.create(dto, userId, 'USER');
  }

  // @UseGuards(AuthGuard('jwt'))
  // @Post()
  // create(
  //   @Body() dto: CreateEventDto,
  //   @Request() req: { user: { userId: string; role?: string } },
  // ) {
  //
  //   return this.eventsService.create(
  //     dto,
  //     req.user.userId,
  //     req.user.role || 'USER',
  //   );
  // }

  @UseGuards(AuthGuard('jwt'))
  @Put(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateEventDto,
    @Request() req: { user: { userId: string; role?: string } },
  ) {
    return this.eventsService.update(
      id,
      dto,
      req.user.userId,
      req.user.role || 'USER',
    );
  }

  @UseGuards(AuthGuard('jwt'))
  @Post(':id/publish')
  publish(
    @Param('id', ParseUUIDPipe) id: string,
    @Request() req: { user: { userId: string; role?: string } },
  ) {
    return this.eventsService.publish(
      id,
      req.user.userId,
      req.user.role || 'USER',
    );
  }

  @UseGuards(AuthGuard('jwt'))
  @Post(':id/cancel')
  cancel(
    @Param('id', ParseUUIDPipe) id: string,
    @Request() req: { user: { userId: string; role?: string } },
  ) {
    return this.eventsService.cancel(
      id,
      req.user.userId,
      req.user.role || 'USER',
    );
  }
}