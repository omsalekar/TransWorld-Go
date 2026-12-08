export type BookingStatus = 'Pending' | 'Confirmed' | 'Cancelled';

export interface Booking {
  id: number;
  userId: number;
  packageId: number;
  travelDate: string;    // ISO date, e.g. "2027-02-10"
  travelers: number;
  totalPrice: number;
  status: BookingStatus;
  createdAt: string;
}

// Used when creating a booking (the server generates the id)
export type NewBooking = Omit<Booking, 'id'>;