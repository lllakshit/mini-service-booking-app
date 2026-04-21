export type BookingRequest = {
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
};

export type Booking = BookingRequest & {
  id: string;
  createdAt: string;
};

