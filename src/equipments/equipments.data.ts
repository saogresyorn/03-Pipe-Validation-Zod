export type EquipmentType = 'camera' | 'laptop' | 'sensor' | 'projector';
export type EquipmentStatus = 'available' | 'borrowed' | 'repair';

export type Equipment = {
  id: number;
  name: string;
  type: EquipmentType;
  status: EquipmentStatus;
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  { id: 1, name: 'Canon EOS R50 Mirrorless Camera', type: 'camera', status: 'available', pricePerDay: 450, year: 2566 },
  { id: 2, name: 'ThinkPad X1 Carbon Gen 11', type: 'laptop', status: 'borrowed', pricePerDay: 600, year: 2566 },
  { id: 3, name: 'Ultrasonic Distance Sensor HC-SR04', type: 'sensor', status: 'available', pricePerDay: 50, year: 2562 },
  { id: 4, name: 'Epson EB-X51 Laser Projector', type: 'projector', status: 'available', pricePerDay: 550, year: 2565 },
  { id: 5, name: 'Sony A7 IV Full Frame', type: 'camera', status: 'repair', pricePerDay: 800, year: 2567 },
  { id: 6, name: 'MacBook Air M2 13-inch', type: 'laptop', status: 'available', pricePerDay: 700, year: 2566 },
  { id: 7, name: 'DHT22 Temperature & Humidity Sensor', type: 'sensor', status: 'borrowed', pricePerDay: 60, year: 2563 },
  { id: 8, name: 'BenQ MH560 Full HD Projector', type: 'projector', status: 'available', pricePerDay: 400, year: 2564 },
  { id: 9, name: 'LiDAR 2D Range Scanner', type: 'sensor', status: 'available', pricePerDay: 350, year: 2567 },
  { id: 10, name: 'Dell Latitude 5440 Laptop', type: 'laptop', status: 'repair', pricePerDay: 500, year: 2567 },
];