// AI smart booking: turns a farmer's own words into form fields and picks a provider.
import { PROVIDERS, SERVICES } from "@/lib/data";
import { fail, handle } from "@/lib/http";

export const POST = handle(async (req) => {
  const body = await req.json().catch(() => null);
  const query = String(body?.query ?? "").trim();
  if (query.length < 10 || query.length > 500) return fail("Describe your need in 10 to 500 characters");

  const key = process.env.GEMINI_API_KEY;
  if (!key) return fail("AI is not configured. Add GEMINI_API_KEY, or fill the form manually.", 503);

  const model = process.env.GEMINI_MODEL || "gemini-3.8-flash";
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
  const system = `You help Indian farmers book farm services. Today is ${today}.
Extract the booking details from the farmer's message, which may be in English, Kannada, Hindi or a mix.
Use an empty string (or 0 for acres) for anything not stated. Do not guess. Dates use YYYY-MM-DD.
Pick the best providerId from this list, considering service match, distance, price, rating and availability.
Give a one or two sentence reason in simple English.
Providers: ${JSON.stringify(PROVIDERS)}`;

  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    signal: AbortSignal.timeout(30000),
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: "user", parts: [{ text: query }] }],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: {
          type: "OBJECT",
          properties: {
            service: { type: "STRING", enum: SERVICES },
            village: { type: "STRING" },
            acres: { type: "NUMBER" },
            date: { type: "STRING" },
            providerId: { type: "STRING" },
            reason: { type: "STRING" },
          },
          required: ["service", "village", "acres", "date", "providerId", "reason"],
        },
      },
    }),
  });
  if (!res.ok) {
    console.error("Gemini error", res.status, await res.text());
    return fail("The AI service is unavailable. Please fill the form manually.", 502);
  }

  const data = await res.json();
  let out;
  try {
    out = JSON.parse(data.candidates[0].content.parts.map((p) => p.text ?? "").join(""));
  } catch {
    return fail("Could not understand the AI reply. Please try again.", 502);
  }

  // Never trust model output blindly
  const service = SERVICES.includes(out.service) ? out.service : "";
  const provider = PROVIDERS.find((p) => p.id === out.providerId && p.services.includes(service));
  return Response.json({
    service,
    village: String(out.village ?? ""),
    acres: Number(out.acres) > 0 ? Number(out.acres) : "",
    date: /^\d{4}-\d{2}-\d{2}$/.test(out.date) && out.date >= today ? out.date : "",
    providerId: provider?.id ?? "",
    reason: provider ? String(out.reason ?? "") : "No matching provider was found.",
  });
});
