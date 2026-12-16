import { listGroups, joinGroup } from "@/lib/store";
import { fail, handle } from "@/lib/http";

export const dynamic = "force-dynamic";

export const GET = handle(async () => Response.json(await listGroups()));

export const PATCH = handle(async (req) => {
  const { id, acres } = (await req.json().catch(() => null)) ?? {};
  const n = Number(acres);
  if (!(n > 0 && n <= 100)) return fail("Enter between 0 and 100 acres");
  const group = await joinGroup(String(id), n);
  return group ? Response.json(group) : fail("Group not found", 404);
});
