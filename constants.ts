import { Trip, Reservation } from './types';

export const MOCK_TRIPS: Trip[] = [
  {
    id: '1',
    from: 'Milano Logistica',
    to: 'Interporto Padova',
    date: '24/01/2024',
    time: '08:30',
    spaceAvailable: '4 Pallet EPAL',
    capacityUnit: 'Pallet',
    maxQuantity: 4,
    price: 80, // Price per unit
    carrierName: 'TransLog Italia',
    carrierPhone: '02/5551234',
    vehicleType: 'Furgone Centinato',
    plate: 'GJ882KL'
  },
  {
    id: '2',
    from: 'Bologna',
    to: 'Roma Tiburtina',
    date: '25/01/2024',
    time: '14:00',
    spaceAvailable: '15 m³',
    capacityUnit: 'm³',
    maxQuantity: 15,
    price: 45, // Price per m3
    carrierName: 'FastCargo Express',
    carrierPhone: '051/9876543',
    vehicleType: 'Motrice 3 Assi',
    plate: 'FF123XX'
  },
  {
    id: '3',
    from: 'Verona',
    to: 'Monaco (DE)',
    date: '26/01/2024',
    time: '06:00',
    spaceAvailable: 'Full Truck',
    capacityUnit: 'Full',
    maxQuantity: 1,
    price: 850,
    carrierName: 'EuroTransport Solutions',
    carrierPhone: '333/1122334',
    vehicleType: 'TIR',
    plate: 'DE-MN456'
  },
  {
    id: '4',
    from: 'Napoli',
    to: 'Milano',
    date: '27/01/2024',
    time: '18:00',
    spaceAvailable: '2 Pallet',
    capacityUnit: 'Pallet',
    maxQuantity: 2,
    price: 110,
    carrierName: 'Sud Logistic',
    carrierPhone: '081/5555555',
    vehicleType: 'Daily Iveco',
    plate: 'NA999ZZ'
  },
];

export const MOCK_RESERVATIONS: Reservation[] = [
  {
    id: 'RES-101',
    tripId: '1',
    companyName: 'Lombardia Food S.r.l.',
    quantity: 2,
    totalPrice: 160,
    status: 'confirmed',
    bookingDate: '20/01/2024'
  },
  {
    id: 'RES-102',
    tripId: '1',
    companyName: 'Tech Components SpA',
    quantity: 1,
    totalPrice: 80,
    status: 'pending',
    bookingDate: '21/01/2024'
  },
  {
    id: 'RES-103',
    tripId: '3',
    companyName: 'Bavaria Motors',
    quantity: 1,
    totalPrice: 850,
    status: 'completed',
    bookingDate: '15/01/2024'
  }
];