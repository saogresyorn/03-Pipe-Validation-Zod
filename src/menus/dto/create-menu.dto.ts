// src/menus/dto/create-menu.dto.ts
import type { MenuCategory } from '../menus.data.js';

export class CreateMenuDto {
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
}