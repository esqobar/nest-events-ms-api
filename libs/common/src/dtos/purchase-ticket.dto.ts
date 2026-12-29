import { IsInt, IsNotEmpty, IsString, IsUUID, Max, Min } from 'class-validator';

export class PurchaseTicketDto {
  @IsString()
  @IsUUID('4', { message: 'Event id must be a valid UUID'})
  @IsNotEmpty({ message: 'Event id is required'})
  eventId: string

  @IsInt({ message: 'quantity must be an integer'})
  @Min(1, { message: 'quantity must be at least 1'})
  @Max(10, { message: 'quantity must be at most 10'})
  quantity: number
}