const bookingModel = require("../models/bookingModel");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^\d{7,15}$/;

function normalizeBookingInput(body) {
  return {
    name: typeof body.name === "string" ? body.name.trim() : "",
    email: typeof body.email === "string" ? body.email.trim().toLowerCase() : "",
    phone: typeof body.phone === "string" ? body.phone.trim() : "",
    service: typeof body.service === "string" ? body.service.trim() : "",
    date: typeof body.date === "string" ? body.date.trim() : ""
  };
}

function validateBookingInput(input) {
  const errors = [];

  if (!input.name) {
    errors.push("Name is required");
  }

  if (!input.email) {
    errors.push("Email is required");
  } else if (!emailRegex.test(input.email)) {
    errors.push("Email must be valid");
  }

  if (!input.phone) {
    errors.push("Phone is required");
  } else if (!phoneRegex.test(input.phone)) {
    errors.push("Phone must contain 7 to 15 digits only");
  }

  if (!input.service) {
    errors.push("Service is required");
  }

  if (!input.date) {
    errors.push("Date is required");
  } else if (Number.isNaN(Date.parse(input.date))) {
    errors.push("Date must be valid");
  }

  return errors;
}

async function getBookings(_req, res, next) {
  try {
    const bookings = await bookingModel.getAllBookings();
    res.status(200).json({ bookings });
  } catch (error) {
    next(error);
  }
}

async function createBooking(req, res, next) {
  try {
    const input = normalizeBookingInput(req.body || {});
    const errors = validateBookingInput(input);

    if (errors.length > 0) {
      return res.status(400).json({
        message: "Validation failed",
        errors
      });
    }

    const booking = await bookingModel.createBooking(input);
    return res.status(201).json({ booking });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createBooking,
  getBookings
};

