import { updateBooking, deleteBooking, mask } from "@/lib/store";
import { validateBooking, cleanBooking } from "@/lib/validate";
import { fail, handle } from "@/lib/http";

export const PUT = handle(async (req, { params }) => {
  const { id } = await params;
  const body = await req.json().catch(() => null);
  if (!body) return fail("Invalid request body");
  const errors = validateBooking(body);
  if (Object.keys(errors).length) return fail("Please fix the highlighted fields", 400, { errors });
  const updated = await updateBooking(id, cleanBooking(body));
  return updated ? Response.json(mask(updated)) : fail("Booking not found", 404);
});

export const DELETE = handle(async (_req, { params }) => {
  const { id } = await params;
  return (await deleteBooking(id)) ? Response.json({ ok: true }) : fail("Booking not found", 404);
});
