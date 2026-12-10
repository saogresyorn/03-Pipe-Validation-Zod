import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { BookingsService } from './bookings.service.js';
import { RoomCode } from './bookings.data.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';
import { UpdateBookingDto } from './dto/update-booking.dto.js';

const MAX_LIMIT = 50;
const ALLOWED_ROOMS: RoomCode[] = ['R301', 'R302', 'R401', 'R402'];
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

function isValidDateString(value: string): boolean {
  if (!DATE_REGEX.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

@Controller({ path: 'bookings', version: '1' })
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  private validatePayload(input: {
    room?: string;
    bookedBy?: string;
    date?: string;
    startHour?: number;
    hours?: number;
  }) {
    if (input.room !== undefined && !ALLOWED_ROOMS.includes(input.room as RoomCode)) {
      throw new BadRequestException(
        `room ต้องเป็นหนึ่งใน: ${ALLOWED_ROOMS.join(', ')}`,
      );
    }
    if (
      input.bookedBy !== undefined &&
      (typeof input.bookedBy !== 'string' ||
        input.bookedBy.trim().length < 1 ||
        input.bookedBy.length > 80)
    ) {
      throw new BadRequestException('bookedBy ต้องเป็นข้อความความยาว 1 ถึง 80 อักขระ');
    }
    if (input.date !== undefined && (typeof input.date !== 'string' || !isValidDateString(input.date))) {
      throw new BadRequestException('date ต้องอยู่ในรูปแบบ YYYY-MM-DD');
    }
    if (
      input.startHour !== undefined &&
      (!Number.isInteger(input.startHour) || input.startHour < 8 || input.startHour > 18)
    ) {
      throw new BadRequestException('startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18');
    }
    if (
      input.hours !== undefined &&
      (!Number.isInteger(input.hours) || input.hours < 1 || input.hours > 4)
    ) {
      throw new BadRequestException('hours ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 4');
    }
  }

  @Get()
  findAll(
    @Query('room') room?: string,
    @Query('date') date?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }
    if (!Number.isInteger(limitNumber) || limitNumber < 1 || limitNumber > MAX_LIMIT) {
      throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
    }

    let validRoom: RoomCode | undefined;
    if (room !== undefined) {
      if (!ALLOWED_ROOMS.includes(room as RoomCode)) {
        throw new BadRequestException(
          `room ต้องเป็นหนึ่งใน: ${ALLOWED_ROOMS.join(', ')}`,
        );
      }
      validRoom = room as RoomCode;
    }

    if (date !== undefined && !isValidDateString(date)) {
      throw new BadRequestException('date ต้องอยู่ในรูปแบบ YYYY-MM-DD');
    }

    return this.bookingsService.findAll(validRoom, date, pageNumber, limitNumber);
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.bookingsService.search(q.trim()) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }

  @Post()
  @HttpCode(201)
  create(@Body() dto: CreateBookingDto) {
    if (
      dto.room === undefined ||
      dto.bookedBy === undefined ||
      dto.date === undefined ||
      dto.startHour === undefined ||
      dto.hours === undefined
    ) {
      throw new BadRequestException('ต้องระบุข้อมูล room, bookedBy, date, startHour และ hours ให้ครบ');
    }
    this.validatePayload(dto);
    return this.bookingsService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBookingDto) {
    this.validatePayload(dto);
    return this.bookingsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.bookingsService.remove(id);
  }
}