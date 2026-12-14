import { createHash } from "node:crypto";
import { Resend } from "resend";
import { contactDetails } from "@/data/siteContent";

export function jsonError(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

export async function readJsonBody(
  request: Request,
  maxBytes = 32 * 1024,
): Promise<{ ok: true; value: unknown } | { ok: false; status: 400 | 413 }> {
  const contentLength = request.headers.get("content-length");
  if (contentLength && /^\d+$/.test(contentLength) && Number(contentLength) > maxBytes) {
    return { ok: false, status: 413 };
  }

  const reader = request.body?.getReader();
  if (!reader) return { ok: false, status: 400 };
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytesRead = 0;
  let text = "";

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytesRead += value.byteLength;
      if (bytesRead > maxBytes) {
        await reader.cancel();
        return { ok: false, status: 413 };
      }
      text += decoder.decode(value, { stream: true });
    }
    text += decoder.decode();
    return { ok: true, value: JSON.parse(text) as unknown };
  } catch {
    return { ok: false, status: 400 };
  }
}

export function getClientFingerprint(request: Request) {
  const salt = process.env.RATE_LIMIT_SALT;
  if (!salt) {
    throw new Error("RATE_LIMIT_SALT is not configured.");
  }
  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;

  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

export async function notifyTeam(subject: string, text: string) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    throw new Error("Resend email is not configured.");
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to: contactDetails.email,
    subject,
    text,
  });
  if (error) throw new Error(error.message);
}

export async function sendMetaConversion({
  eventName,
  eventId,
  request,
}: {
  eventName: "Lead" | "Schedule";
  eventId: string;
  request: Request;
}) {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const accessToken = process.env.META_ACCESS_TOKEN;
  const apiVersion = process.env.META_GRAPH_API_VERSION;
  if (!pixelId || !accessToken || !apiVersion || !/^v\d+\.\d+$/.test(apiVersion)) {
    return false;
  }

  const response = await fetch(
    `https://graph.facebook.com/${apiVersion}/${encodeURIComponent(pixelId)}/events`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(3000),
      body: JSON.stringify({
        data: [
          {
            event_name: eventName,
            event_time: Math.floor(Date.now() / 1000),
            event_id: eventId,
            action_source: "website",
            event_source_url: getEventSourceUrl(request),
            user_data: {
              client_user_agent: request.headers.get("user-agent") || undefined,
            },
          },
        ],
        access_token: accessToken,
      }),
    },
  );
  if (!response.ok) {
    console.error("Meta Conversions API rejected an opted-in event.", {
      status: response.status,
      eventName,
    });
    return false;
  }
  return true;
}

function getEventSourceUrl(request: Request) {
  const requestUrl = new URL(request.url);
  const referer = request.headers.get("referer");
  if (!referer) return requestUrl.origin;

  try {
    const refererUrl = new URL(referer);
    if (refererUrl.origin === requestUrl.origin) {
      return `${refererUrl.origin}${refererUrl.pathname}`;
    }
  } catch {
    return requestUrl.origin;
  }
  return requestUrl.origin;
}

export function todayInPakistan() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Karachi",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? "";
  return `${part("year")}-${part("month")}-${part("day")}`;
}
