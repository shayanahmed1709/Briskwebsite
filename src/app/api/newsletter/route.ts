import { z } from "zod";
import { getClientFingerprint, isSameOrigin, jsonError, readJsonBody } from "@/lib/backend";
import { createSupabaseServiceClient } from "@/lib/supabase/server";

const newsletterSchema = z.object({
  email: z.string().trim().email().max(254),
  consent: z.literal(true),
});

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return jsonError("Invalid request origin.", 403);
  const body = await readJsonBody(request, 8 * 1024);
  if (!body.ok) return jsonError(body.status === 413 ? "Request is too large." : "Request body must be valid JSON.", body.status);
  const parsed = newsletterSchema.safeParse(body.value);
  if (!parsed.success) return jsonError("Enter a valid email and consent to updates.", 400);

  try {
    const client = createSupabaseServiceClient();
    const { data, error } = await client.rpc("subscribe_newsletter", {
      p_fingerprint: getClientFingerprint(request),
      p_email: parsed.data.email,
      p_consented: parsed.data.consent,
    });
    if (error) throw error;
    if (!data?.allowed) return jsonError("Too many requests. Please try again later.", 429);
    return Response.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("Newsletter signup failed.", error);
    return jsonError("We couldn't save your subscription. Please try again.", 503);
  }
}
