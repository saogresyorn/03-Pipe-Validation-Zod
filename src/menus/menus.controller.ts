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
import { CreateMenuDto } from './dto/create-menu.dto.js';
import { UpdateMenuDto } from './dto/update-menu.dto.js';
import { MenuCategory } from './menus.data.js';
import { MenusService } from './menus.service.js';

const MAX_LIMIT = 50;
const ALLOWED_CATEGORIES: MenuCategory[] = ['rice', 'noodle', 'drink', 'dessert'];

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  private validatePayload(input: {
    name?: string;
    shop?: string;
    category?: string;
    price?: number;
    spicyLevel?: number;
  }) {
    if (
      input.name !== undefined &&
      (typeof input.name !== 'string' || input.name.trim().length < 1 || input.name.length > 120)
    ) {
      throw new BadRequestException('name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ');
    }
    if (
      input.shop !== undefined &&
      (typeof input.shop !== 'string' || input.shop.trim().length < 1 || input.shop.length > 60)
    ) {
      throw new BadRequestException('shop ต้องเป็นข้อความความยาว 1 ถึง 60 อักขระ');
    }
    if (
      input.category !== undefined &&
      !ALLOWED_CATEGORIES.includes(input.category as MenuCategory)
    ) {
      throw new BadRequestException(
        `category ต้องเป็นหนึ่งใน: ${ALLOWED_CATEGORIES.join(', ')}`,
      );
    }
    if (
      input.price !== undefined &&
      (!Number.isInteger(input.price) || input.price < 10 || input.price > 500)
    ) {
      throw new BadRequestException('price ต้องเป็นจำนวนเต็มตั้งแต่ 10 ถึง 500');
    }
    if (
      input.spicyLevel !== undefined &&
      (!Number.isInteger(input.spicyLevel) || input.spicyLevel < 0 || input.spicyLevel > 5)
    ) {
      throw new BadRequestException('spicyLevel ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5');
    }
  }

  @Get()
  findAll(
    @Query('shop') shop?: string,
    @Query('maxPrice') maxPrice?: string,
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

    let maxPriceNumber: number | undefined;
    if (maxPrice !== undefined) {
      if (maxPrice.trim() === '' || Number.isNaN(Number(maxPrice))) {
        throw new BadRequestException('maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
      }
      maxPriceNumber = Number(maxPrice);
      if (!Number.isInteger(maxPriceNumber) || maxPriceNumber < 0) {
        throw new BadRequestException('maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
      }
    }

    return this.menusService.findAll(shop, maxPriceNumber, pageNumber, limitNumber);
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.menusService.search(q.trim()) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.menusService.findOne(id);
  }

  @Post()
  @HttpCode(201)
  create(@Body() dto: CreateMenuDto) {
    if (
      dto.name === undefined ||
      dto.shop === undefined ||
      dto.category === undefined ||
      dto.price === undefined ||
      dto.spicyLevel === undefined
    ) {
      throw new BadRequestException('ต้องระบุข้อมูล name, shop, category, price และ spicyLevel ให้ครบ');
    }
    this.validatePayload(dto);
    return this.menusService.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateMenuDto) {
    this.validatePayload(dto);
    return this.menusService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.menusService.remove(id);
  }
}