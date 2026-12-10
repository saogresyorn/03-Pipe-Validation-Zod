export type RoomCode = 'R301' | 'R302' | 'R401' | 'R402';

export type Booking = {
  id: number;
  room: RoomCode;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
};

export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'สมชาย ใจดี', date: '2026-12-01', startHour: 9, hours: 2 },
  { id: 2, room: 'R302', bookedBy: 'กัญญา สุวรรณ', date: '2026-12-01', startHour: 13, hours: 3 },
  { id: 3, room: 'R401', bookedBy: 'วิชัย พงษ์ไพบูลย์', date: '2026-12-02', startHour: 10, hours: 2 },
  { id: 4, room: 'R402', bookedBy: 'นภาวรรณ แสงทอง', date: '2026-12-02', startHour: 14, hours: 1 },
  { id: 5, room: 'R301', bookedBy: 'ธนากร ศรีสุข', date: '2026-12-03', startHour: 8, hours: 2 },
  { id: 6, room: 'R302', bookedBy: 'พิมพ์ชนก รัตนวงศ์', date: '2026-12-03', startHour: 11, hours: 4 },
  { id: 7, room: 'R401', bookedBy: 'ภูมิพัฒน์ จันทร์เพ็ญ', date: '2026-12-04', startHour: 15, hours: 2 },
  { id: 8, room: 'R402', bookedBy: 'อารยา ทองคำ', date: '2026-12-04', startHour: 9, hours: 3 },
  { id: 9, room: 'R301', bookedBy: 'ณัฐวุฒิ มั่นคง', date: '2026-12-05', startHour: 16, hours: 2 },
  { id: 10, room: 'R302', bookedBy: 'สิริกานต์ เจริญสุข', date: '2026-12-05', startHour: 10, hours: 1 },
];