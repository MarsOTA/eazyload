export interface Trip {
  id: string;
  from: string;
  to: string;
  date: string;
  time: string;
  spaceAvailable: string; // Changed from seatsAvailable
  capacityUnit: string; // e.g., 'Pallet', 'm3', 'kg'
  maxQuantity: number;
  price: number;
  carrierName: string; // Changed from driverName
  carrierPhone: string;
  vehicleType: string;
  plate: string;
}

export interface Reservation {
  id: string;
  tripId: string;
  companyName: string;
  quantity: number;
  totalPrice: number;
  status: 'confirmed' | 'pending' | 'completed';
  bookingDate: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'client' | 'carrier';
}