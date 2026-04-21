import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { createBookingRequest } from "../services/bookingApi";
import type { Booking, BookingRequest } from "../types/booking";

type BookingState = {
  currentBooking: Booking | null;
  loading: boolean;
  error: string | null;
};

const initialState: BookingState = {
  currentBooking: null,
  loading: false,
  error: null
};

export const createBooking = createAsyncThunk<
  Booking,
  BookingRequest,
  {
    rejectValue: string;
  }
>("booking/createBooking", async (payload, { rejectWithValue }) => {
  try {
    return await createBookingRequest(payload);
  } catch (error) {
    return rejectWithValue(error instanceof Error ? error.message : "Booking failed");
  }
});

const bookingSlice = createSlice({
  name: "booking",
  initialState,
  reducers: {
    clearBookingError(state) {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(createBooking.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createBooking.fulfilled, (state, action) => {
        state.loading = false;
        state.currentBooking = action.payload;
      })
      .addCase(createBooking.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Unable to create booking";
      });
  }
});

export const { clearBookingError } = bookingSlice.actions;
export default bookingSlice.reducer;

