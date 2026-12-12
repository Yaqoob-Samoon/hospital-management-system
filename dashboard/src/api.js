// One place for the API address. Set VITE_API_URL in a .env file to change it.
export const API = import.meta.env.VITE_API_URL || "http://localhost:4000/api/v1";

export const DEPARTMENTS = [
  "Pediatrics",
  "Orthopedics",
  "Cardiology",
  "Neurology",
  "Oncology",
  "Radiology",
  "Physical Therapy",
  "Dermatology",
  "ENT",
];

// Today's date at the hospital, as "YYYY-MM-DD"
export const clinicToday = () =>
  new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Karachi" });

export const errorText = (error) =>
  error?.response?.data?.message || "Something went wrong. Please try again.";
