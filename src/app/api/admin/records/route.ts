import { z } from "zod";
import { getApprovedAdmin } from "@/lib/supabase/admin";
import { isSameOrigin, jsonError, readJsonBody } from "@/lib/backend";

const updateSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("lead"),
    id: z.string().uuid(),
    status: z.enum(["new", "contacted", "qualified", "closed"]),
  }),
  z.object({
    type: z.literal("booking"),
    id: z.string().uuid(),
    status: z.enum(["requested", "confirmed", "declined", "completed"]),
  }),
  z.object({
    type: z.literal("profile"),
    id: z.string().uuid(),
    status: z.enum(["pending", "approved", "suspended"]),
  }),
  z.object({
    type: z.literal("project"),
    id: z.string().uuid(),
    status: z.enum(["planning", "in_progress", "on_hold", "completed"]),
  }),
]);

const projectSchema = z.object({
  clientId: z.string().uuid(),
  name: z.string().trim().min(2).max(160),
  summary: z.string().trim().max(2000).optional().default(""),
  nextStep: z.string().trim().max(500).optional().default(""),
});

export async function PATCH(request: Request) {
  if (!isSameOrigin(request)) return jsonError("Invalid request origin.", 403);
  const admin = await getApprovedAdmin();
  if (!admin) return jsonError("Administrator access is required.", 403);

  const body = await readJsonBody(request, 16 * 1024);
  if (!body.ok) return jsonError(body.status === 413 ? "Request is too large." : "Request body must be valid JSON.", body.status);
  const parsed = updateSchema.safeParse(body.value);
  if (!parsed.success) return jsonError("Invalid status update.", 400);

  const { data, error } = parsed.data.type === "profile"
    ? await admin.supabase
        .from("profiles")
        .update({ account_status: parsed.data.status })
        .eq("id", parsed.data.id)
        .select("id")
        .maybeSingle()
    : parsed.data.type === "project"
      ? await admin.supabase
          .from("client_projects")
          .update({ status: parsed.data.status, updated_at: new Date().toISOString() })
          .eq("id", parsed.data.id)
          .select("id")
          .maybeSingle()
      : await admin.supabase
          .from(parsed.data.type === "lead" ? "leads" : "bookings")
          .update({ status: parsed.data.status })
          .eq("id", parsed.data.id)
          .select("id")
          .maybeSingle();

  if (error) {
    console.error("Administrator status update failed.", error);
    return jsonError("Unable to update this record.", 500);
  }
  if (!data) return jsonError("Record not found.", 404);
  return Response.json({ success: true });
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return jsonError("Invalid request origin.", 403);
  const admin = await getApprovedAdmin();
  if (!admin) return jsonError("Administrator access is required.", 403);

  const body = await readJsonBody(request, 16 * 1024);
  if (!body.ok) return jsonError(body.status === 413 ? "Request is too large." : "Request body must be valid JSON.", body.status);
  const parsed = projectSchema.safeParse(body.value);
  if (!parsed.success) return jsonError("Enter a valid client project.", 400);

  const { error } = await admin.supabase.from("client_projects").insert({
    client_id: parsed.data.clientId,
    name: parsed.data.name,
    summary: parsed.data.summary,
    next_step: parsed.data.nextStep,
  });
  if (error) {
    console.error("Administrator project creation failed.", error);
    return jsonError("Unable to create the project.", 500);
  }
  return Response.json({ success: true }, { status: 201 });
}

export async function DELETE(request: Request) {
  if (!isSameOrigin(request)) return jsonError("Invalid request origin.", 403);
  const admin = await getApprovedAdmin();
  if (!admin) return jsonError("Administrator access is required.", 403);

  const id = z.string().uuid().safeParse(new URL(request.url).searchParams.get("id"));
  if (!id.success) return jsonError("Invalid subscriber.", 400);

  const { data, error } = await admin.supabase
    .from("newsletter_subscribers")
    .delete()
    .eq("id", id.data)
    .select("id")
    .maybeSingle();
  if (error) {
    console.error("Administrator subscriber removal failed.", error);
    return jsonError("Unable to remove this subscriber.", 500);
  }
  if (!data) return jsonError("Subscriber not found.", 404);
  return Response.json({ success: true });
}
