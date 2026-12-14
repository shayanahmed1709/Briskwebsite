import { z } from "zod";
import { getClientFingerprint, isSameOrigin, jsonError, notifyTeam, readJsonBody, sendMetaConversion, todayInPakistan } from "@/lib/backend";
import { createSupabaseServiceClient } from "@/lib/supabase/server";
import { randomUUID } from "node:crypto";

const bookingSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  company: z.string().trim().max(160).optional().default(""),
  phone: z.string().trim().max(40).optional().default(""),
  preferredDate: z.string().date(),
  preferredTime: z.string().trim().min(2).max(80),
  details: z.string().trim().max(2000).optional().default(""),
  analyticsConsent: z.boolean().optional().default(false),
  website: z.string().max(0).optional(),
});

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return jsonError("Invalid request origin.", 403);
  const body = await readJsonBody(request);
  if (!body.ok) return jsonError(body.status === 413 ? "Request is too large." : "Request body must be valid JSON.", body.status);
  const parsed = bookingSchema.safeParse(body.value);
  if (!parsed.success) return jsonError("Check the booking fields and try again.", 400);
  if (parsed.data.website) return Response.json({ success: true });
  if (parsed.data.preferredDate < todayInPakistan()) {
    return jsonError("Choose today or a future preferred date.", 400);
  }

  try {
    const client = createSupabaseServiceClient();
    const { data, error } = await client.rpc("submit_public_booking", {
      p_fingerprint: getClientFingerprint(request),
      p_name: parsed.data.name,
      p_email: parsed.data.email,
      p_company: parsed.data.company,
      p_phone: parsed.data.phone,
      p_preferred_date: parsed.data.preferredDate,
      p_preferred_time: parsed.data.preferredTime,
      p_details: parsed.data.details,
    });
    if (error) throw error;
    if (!data?.allowed) return jsonError("Too many requests. Please try again later.", 429);

    let notificationSent = true;
    try {
      await notifyTeam(
        "Free consultation booking request",
        [
          `Name: ${parsed.data.name}`,
          `Email: ${parsed.data.email}`,
          `Company: ${parsed.data.company || "Not provided"}`,
          `Phone: ${parsed.data.phone || "Not provided"}`,
          `Preferred date: ${parsed.data.preferredDate}`,
          `Preferred time: ${parsed.data.preferredTime}`,
          "",
          parsed.data.details,
        ].join("\n"),
      );
    } catch (error) {
      notificationSent = false;
      console.error("Booking saved but team notification failed.", error);
    }

    const eventId = parsed.data.analyticsConsent ? randomUUID() : undefined;
    let conversionSent = false;
    if (eventId) {
      try {
        conversionSent = await sendMetaConversion({
          eventName: "Schedule",
          eventId,
          request,
        });
      } catch (error) {
        console.error("Booking was saved but Meta conversion delivery failed.", error);
      }
    }

    return Response.json(
      { success: true, notificationSent, eventId, conversionSent },
      { status: 201 },
    );
  } catch (error) {
    console.error("Booking request failed.", error);
    return jsonError("We couldn't save your booking request. Please try again.", 503);
  }
}
