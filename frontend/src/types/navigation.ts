import type { Booking } from "./booking";
import type { Service } from "./service";

export type RootStackParamList = {
  Home: undefined;
  BookingForm: {
    service: Service;
  };
  BookingConfirmation: {
    booking: Booking;
  };
};

