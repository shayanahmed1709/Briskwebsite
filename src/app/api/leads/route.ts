import { z } from "zod";
import { getClientFingerprint, isSameOrigin, jsonError, notifyTeam, readJsonBody, sendMetaConversion } from "@/lib/backend";
import { createSupabaseServiceClient } from "@/lib/supabase/server";
import { randomUUID } from "node:crypto";

const leadSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(40).optional().default(""),
  company: z.string().trim().max(160).optional().default(""),
  service: z.string().trim().min(1).max(100),
  details: z.string().trim().min(10).max(5000),
  analyticsConsent: z.boolean().optional().default(false),
  website: z.string().max(0).optional(),
});

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return jsonError("Invalid request origin.", 403);

  const body = await readJsonBody(request);
  if (!body.ok) return jsonError(body.status === 413 ? "Request is too large." : "Request body must be valid JSON.", body.status);
  const parsed = leadSchema.safeParse(body.value);
  if (!parsed.success) return jsonError("Check the form fields and try again.", 400);
  if (parsed.data.website) return Response.json({ success: true });

  try {
    const client = createSupabaseServiceClient();
    const { data, error } = await client.rpc("submit_public_lead", {
      p_fingerprint: getClientFingerprint(request),
      p_name: parsed.data.name,
      p_email: parsed.data.email,
      p_phone: parsed.data.phone,
      p_company: parsed.data.company,
      p_service: parsed.data.service,
      p_details: parsed.data.details,
    });
    if (error) throw error;
    if (!data?.allowed) return jsonError("Too many requests. Please try again later.", 429);

    let notificationSent = true;
    try {
      await notifyTeam(
        `Website inquiry: ${parsed.data.service}`,
        [
          `Name: ${parsed.data.name}`,
          `Email: ${parsed.data.email}`,
          `Phone: ${parsed.data.phone || "Not provided"}`,
          `Company: ${parsed.data.company || "Not provided"}`,
          `Service: ${parsed.data.service}`,
          "",
          parsed.data.details,
        ].join("\n"),
      );
    } catch (error) {
      notificationSent = false;
      console.error("Lead saved but team notification failed.", error);
    }

    const eventId = parsed.data.analyticsConsent ? randomUUID() : undefined;
    let conversionSent = false;
    if (eventId) {
      try {
        conversionSent = await sendMetaConversion({
          eventName: "Lead",
          eventId,
          request,
        });
      } catch (error) {
        console.error("Lead was saved but Meta conversion delivery failed.", error);
      }
    }

    return Response.json(
      { success: true, notificationSent, eventId, conversionSent },
      { status: 201 },
    );
  } catch (error) {
    console.error("Lead submission failed.", error);
    return jsonError("We couldn't save your request. Please try again.", 503);
  }
}
