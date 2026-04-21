const crypto = require("crypto");
const fs = require("fs/promises");
const path = require("path");

const DATA_DIR = path.join(__dirname, "..", "data");
const DB_FILE = path.join(DATA_DIR, "bookings.json");

let queue = Promise.resolve();

async function ensureDatabase() {
  await fs.mkdir(DATA_DIR, { recursive: true });

  try {
    await fs.access(DB_FILE);
  } catch {
    await fs.writeFile(DB_FILE, "[]\n", "utf8");
  }
}

async function readBookingsUnsafe() {
  await ensureDatabase();
  const raw = await fs.readFile(DB_FILE, "utf8");

  try {
    const parsed = JSON.parse(raw || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    const error = new Error("Bookings database is not valid JSON");
    error.statusCode = 500;
    throw error;
  }
}

async function writeBookingsUnsafe(bookings) {
  await ensureDatabase();
  const tempFile = `${DB_FILE}.${process.pid}.${Date.now()}.tmp`;
  await fs.writeFile(tempFile, `${JSON.stringify(bookings, null, 2)}\n`, "utf8");
  await fs.rename(tempFile, DB_FILE);
}

function runExclusive(task) {
  const result = queue.then(task, task);
  queue = result.catch(() => undefined);
  return result;
}

function generateBookingId() {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const suffix = crypto.randomBytes(4).toString("hex").toUpperCase();
  return `BK-${date}-${suffix}`;
}

async function getAllBookings() {
  return runExclusive(async () => readBookingsUnsafe());
}

async function createBooking(data) {
  return runExclusive(async () => {
    const bookings = await readBookingsUnsafe();
    const now = new Date().toISOString();
    const booking = {
      id: generateBookingId(),
      name: data.name,
      email: data.email,
      phone: data.phone,
      service: data.service,
      date: data.date,
      createdAt: now
    };

    bookings.push(booking);
    await writeBookingsUnsafe(bookings);

    return booking;
  });
}

module.exports = {
  createBooking,
  getAllBookings
};

