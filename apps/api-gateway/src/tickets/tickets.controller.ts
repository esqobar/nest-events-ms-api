import {
  Body,
  Controller,
  UseGuards,
  Request,
  Post,
  Get,
  Param,
  ParseUUIDPipe,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TicketsService } from './tickets.service';
import { CheckInTicketDto, PurchaseTicketDto } from '@app/common';

@Controller('tickets')
@UseGuards(AuthGuard('jwt'))
export class TicketsController {
  constructor(private ticketService: TicketsService) {}

  @Post('purchase')
  purchase(
    @Body() dto: PurchaseTicketDto,
    @Request() req: { user: { userId: string } },
  ) {
    return this.ticketService.purchase(dto, req.user.userId);
  }

  @Get('my-tickets')
  findMyTickets(@Request() req: { user: { userId: string } }) {
    return this.ticketService.findMyTickets(req.user.userId);
  }

  @Get(':id')
  findOne(
    @Param('id', ParseUUIDPipe) id: string,
    @Request() req: { user: { userId: string } },
  ) {
    return this.ticketService.findOne(id, req.user.userId);
  }

  @Get(':id/cancel')
  cancel(
    @Param('id', ParseUUIDPipe) id: string,
    @Request() req: { user: { userId: string } },
  ) {
    return this.ticketService.cancel(id, req.user.userId);
  }

  @Post('check-in')
  checkIn(
    @Body() dto: CheckInTicketDto,
    @Request() req: { user: { userId: string } },
  ) {
    return this.ticketService.checkIn(dto, req.user.userId);
  }

  @Get('event/:eventId')
  findEventTickets(
    @Param('eventId', ParseUUIDPipe) eventId: string,
    @Request() req: { user: { userId: string } },
  ) {
    return this.ticketService.findEventTickets(eventId, req.user.userId);
  }
}