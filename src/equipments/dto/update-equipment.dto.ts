// src/equipments/dto/update-equipment.dto.ts
import type { EquipmentStatus, EquipmentType } from '../equipments.data.js';

export class UpdateEquipmentDto {
  name?: string;
  type?: EquipmentType;
  status?: EquipmentStatus;
  pricePerDay?: number;
  year?: number;
}