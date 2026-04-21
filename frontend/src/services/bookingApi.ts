import { api, getApiErrorMessage } from "./api";
import type { Booking, BookingRequest } from "../types/booking";

type CreateBookingResponse = {
  booking: Booking;
};

export async function createBookingRequest(payload: BookingRequest): Promise<Booking> {
  try {
    const response = await api.post<CreateBookingResponse>("/bookings", payload);
    return response.data.booking;
  } catch (error) {
    throw new Error(getApiErrorMessage(error));
  }
}

