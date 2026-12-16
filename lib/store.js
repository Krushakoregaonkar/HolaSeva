// Uses MongoDB when MONGODB_URI is set, otherwise server memory (resets on restart).
import { MongoClient } from "mongodb";
import { randomUUID } from "crypto";
import { GROUPS } from "./data";

const mem = (globalThis.__store ??= { bookings: [], groups: structuredClone(GROUPS) });

async function db() {
  if (!process.env.MONGODB_URI) return null;
  globalThis.__mongo ??= new MongoClient(process.env.MONGODB_URI).connect().catch((e) => {
    globalThis.__mongo = undefined;
    throw e;
  });
  return (await globalThis.__mongo).db("holaseva");
}
const noId = { projection: { _id: 0 } };

export async function listBookings() {
  const d = await db();
  return d ? d.collection("bookings").find({}, noId).sort({ createdAt: -1 }).toArray() : [...mem.bookings];
}

export async function createBooking(data) {
  const booking = { ...data, id: randomUUID(), createdAt: Date.now() };
  const d = await db();
  if (d) await d.collection("bookings").insertOne({ ...booking });
  else mem.bookings.unshift(booking);
  return booking;
}

export async function updateBooking(id, data) {
  const d = await db();
  if (d) return d.collection("bookings").findOneAndUpdate({ id }, { $set: data }, { returnDocument: "after", ...noId });
  const found = mem.bookings.find((b) => b.id === id);
  return found ? Object.assign(found, data) : null;
}

export async function deleteBooking(id) {
  const d = await db();
  if (d) return (await d.collection("bookings").deleteOne({ id })).deletedCount > 0;
  const i = mem.bookings.findIndex((b) => b.id === id);
  if (i < 0) return false;
  mem.bookings.splice(i, 1);
  return true;
}

async function groupCollection() {
  const d = await db();
  if (!d) return null;
  const c = d.collection("groups");
  for (const g of GROUPS) await c.updateOne({ id: g.id }, { $setOnInsert: g }, { upsert: true });
  return c;
}

export async function listGroups() {
  const c = await groupCollection();
  return c ? c.find({}, noId).sort({ id: 1 }).toArray() : mem.groups;
}

export async function joinGroup(id, acres) {
  const c = await groupCollection();
  if (c) return c.findOneAndUpdate({ id }, { $inc: { pooled: acres } }, { returnDocument: "after", ...noId });
  const g = mem.groups.find((x) => x.id === id);
  if (g) g.pooled += acres;
  return g ?? null;
}

// Public responses never include the full phone number
export const mask = (b) => ({ ...b, phone: "******" + b.phone.slice(-4) });
