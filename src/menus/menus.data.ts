export type MenuCategory = 'rice' | 'noodle' | 'drink' | 'dessert';
//10
export type Menu = {
  id: number;
  name: string;
  shop: string;
  category: MenuCategory;
  price: number;
  spicyLevel: number;
};

export const menus: Menu[] = [
  { id: 1, name: 'ข้าวกะเพราหมูสับไข่ดาว', shop: 'ร้านป้าศรีตามสั่ง', category: 'rice', price: 55, spicyLevel: 3 },
  { id: 2, name: 'ก๋วยเตี๋ยวต้มยำหมูเด้ง', shop: 'ก๋วยเตี๋ยวเรือลุงสม', category: 'noodle', price: 50, spicyLevel: 4 },
  { id: 3, name: 'ชาเย็นนมสด', shop: 'มุมเครื่องดื่มพี่แนน', category: 'drink', price: 35, spicyLevel: 0 },
  { id: 4, name: 'บัวลอยไข่หวาน', shop: 'ขนมหวานแม่น้อย', category: 'dessert', price: 40, spicyLevel: 0 },
  { id: 5, name: 'ข้าวหมูกระเทียมพริกไทย', shop: 'ร้านป้าศรีตามสั่ง', category: 'rice', price: 50, spicyLevel: 1 },
  { id: 6, name: 'บะหมี่เกี๊ยวหมูแดง', shop: 'ก๋วยเตี๋ยวเรือลุงสม', category: 'noodle', price: 45, spicyLevel: 1 },
  { id: 7, name: 'อเมริกาโน่เย็น', shop: 'มุมเครื่องดื่มพี่แนน', category: 'drink', price: 45, spicyLevel: 0 },
  { id: 8, name: 'เฉาก๊วยนมสด', shop: 'ขนมหวานแม่น้อย', category: 'dessert', price: 35, spicyLevel: 0 },
  { id: 9, name: 'ข้าวคลุกกะปิ', shop: 'ครัวคุณทิพย์', category: 'rice', price: 60, spicyLevel: 2 },
  { id: 10, name: 'ผัดซีอิ๊วเส้นใหญ่ไก่', shop: 'ครัวคุณทิพย์', category: 'noodle', price: 50, spicyLevel: 1 },
];