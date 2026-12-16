import { listBookings, createBooking, mask } from "@/lib/store";
import { validateBooking, cleanBooking } from "@/lib/validate";
import { fail, handle } from "@/lib/http";

export const dynamic = "force-dynamic";

export const GET = handle(async () => Response.json((await listBookings()).map(mask)));

export const POST = handle(async (req) => {
  const body = await req.json().catch(() => null);
  if (!body) return fail("Invalid request body");
  const errors = validateBooking(body);
  if (Object.keys(errors).length) return fail("Please fix the highlighted fields", 400, { errors });
  return Response.json(mask(await createBooking(cleanBooking(body))), { status: 201 });
});
