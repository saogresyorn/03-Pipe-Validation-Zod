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
import { CreateEquipmentDto } from './dto/create-equipment.dto.js';
import { UpdateEquipmentDto } from './dto/update-equipment.dto.js';
import { EquipmentStatus, EquipmentType } from './equipments.data.js';
import { EquipmentsService } from './equipments.service.js';

const MAX_LIMIT = 50;
const ALLOWED_TYPES: EquipmentType[] = ['camera', 'laptop', 'sensor', 'projector'];
const ALLOWED_STATUSES: EquipmentStatus[] = ['available', 'borrowed', 'repair'];

@Controller({ path: 'equipments', version: '1' })
export class EquipmentsController {
  constructor(private readonly equipmentsService: EquipmentsService) {}

  private validateType(type?: string): EquipmentType | undefined {
    if (type === undefined) return undefined;
    if (!ALLOWED_TYPES.includes(type as EquipmentType)) {
      throw new BadRequestException(
        `type ต้องเป็นหนึ่งใน: ${ALLOWED_TYPES.join(', ')}`,
      );
    }
    return type as EquipmentType;
  }

  private validateStatus(status?: string): EquipmentStatus | undefined {
    if (status === undefined) return undefined;
    if (!ALLOWED_STATUSES.includes(status as EquipmentStatus)) {
      throw new BadRequestException(
        `status ต้องเป็นหนึ่งใน: ${ALLOWED_STATUSES.join(', ')}`,
      );
    }
    return status as EquipmentStatus;
  }

  private validatePayload(input: {
    name?: string;
    type?: string;
    status?: string;
    pricePerDay?: number;
    year?: number;
  }) {
    if (input.name !== undefined && (typeof input.name !== 'string' || input.name.trim().length < 1 || input.name.length > 120)) {
      throw new BadRequestException('name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ');
    }
    if (input.type !== undefined) {
      this.validateType(input.type);
    }
    if (input.status !== undefined) {
      this.validateStatus(input.status);
    }
    if (
      input.pricePerDay !== undefined &&
      (!Number.isInteger(input.pricePerDay) || input.pricePerDay < 0 || input.pricePerDay > 5000)
    ) {
      throw new BadRequestException('pricePerDay ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5000');
    }
    if (
      input.year !== undefined &&
      (!Number.isInteger(input.year) || input.year < 2550 || input.year > 2569)
    ) {
      throw new BadRequestException('year ต้องเป็นจำนวนเต็มตั้งแต่ 2550 ถึง 2569');
    }
  }

  @Get()
  findAll(
    @Query('type') type?: string,
    @Query('status') status?: string,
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

    const validType = this.validateType(type);
    const validStatus = this.validateStatus(status);
    return this.equipmentsService.findAll(validType, validStatus, pageNumber, limitNumber);
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.equipmentsService.search(q.trim()) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.equipmentsService.findOne(id);
  }

  @Post()
  @HttpCode(201)
  create(@Body() dto: CreateEquipmentDto) {
    if (
      dto.name === undefined ||
      dto.type === undefined ||
      dto.status === undefined ||
      dto.pricePerDay === undefined ||
      dto.year === undefined
    ) {
      throw new BadRequestException('ต้องระบุข้อมูล name, type, status, pricePerDay และ year ให้ครบ');
    }
    this.validatePayload(dto);
    return this.equipmentsService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateEquipmentDto) {
    this.validatePayload(dto);
    return this.equipmentsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.equipmentsService.remove(id);
  }
}