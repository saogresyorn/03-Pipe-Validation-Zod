// src/menus/dto/update-menu.dto.ts
import type { MenuCategory } from '../menus.data.js';

export class UpdateMenuDto {
  name?: string;
  shop?: string;
  category?: MenuCategory;
  price?: number;
  spicyLevel?: number;
}