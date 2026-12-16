import { SERVICES, PROVIDERS } from "./data";

export function validateBooking(b = {}) {
  const errors = {};
  const text = (v) => String(v ?? "").trim();
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
  const acres = Number(b.acres);

  if (text(b.name).length < 2 || text(b.name).length > 60) errors.name = "Enter a name (2 to 60 characters)";
  if (!/^[6-9]\d{9}$/.test(text(b.phone))) errors.phone = "Enter a valid 10-digit mobile number";
  if (text(b.village).length < 2 || text(b.village).length > 60) errors.village = "Enter your village";
  if (!SERVICES.includes(b.service)) errors.service = "Choose a service";
  if (!(acres > 0 && acres <= 1000)) errors.acres = "Enter an area between 0 and 1000 acres";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text(b.date)) || b.date < today) errors.date = "Choose today or a later date";
  if (b.providerId) {
    const p = PROVIDERS.find((x) => x.id === b.providerId);
    if (!p || !p.services.includes(b.service)) errors.providerId = "This provider does not offer that service";
  }
  return errors;
}

export function cleanBooking(b) {
  return {
    name: String(b.name).trim(),
    phone: String(b.phone).trim(),
    village: String(b.village).trim(),
    service: b.service,
    acres: Number(b.acres),
    date: b.date,
    providerId: b.providerId || "",
  };
}
