// Clinic hours: 9 AM to 5 PM in 30-minute slots, with a break from 1 PM to 2 PM
const OPEN = 9 * 60;
const CLOSE = 17 * 60;
const BREAK_START = 13 * 60;
const BREAK_END = 14 * 60;
const SLOT_MINUTES = 30;
const TIME_ZONE = "Asia/Karachi";

const toTime = (minutes) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;

// ["09:00", "09:30", ... "16:30"]
export const ALL_SLOTS = [];
for (let m = OPEN; m < CLOSE; m += SLOT_MINUTES) {
  if (m < BREAK_START || m >= BREAK_END) ALL_SLOTS.push(toTime(m));
}

// Current clinic date and time as "YYYY-MM-DD HH:mm"
export const clinicNow = (now = new Date()) =>
  now.toLocaleString("sv-SE", { timeZone: TIME_ZONE }).slice(0, 16);

export const isValidDate = (date) => {
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const parsed = new Date(`${date}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(date);
};

// Both sides use the same format, so plain string comparison works
export const isPast = (date, time) => `${date} ${time}` <= clinicNow();

export const getFreeSlots = (date, takenSlots) =>
  ALL_SLOTS.filter((time) => !takenSlots.includes(time) && !isPast(date, time));
