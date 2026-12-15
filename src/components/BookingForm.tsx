"use client";

import { useState, type FormEvent } from "react";

function todayInPakistan() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Karachi",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const value = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return `${value("year")}-${value("month")}-${value("day")}`;
}

export default function BookingForm() {
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    setIsSubmitting(true);
    setMessage("");

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          company: data.get("company"),
          phone: data.get("phone"),
          preferredDate: data.get("preferredDate"),
          preferredTime: data.get("preferredTime"),
          details: data.get("details"),
          website: data.get("website"),
          analyticsConsent: window.localStorage.getItem("brisk-analytics-consent") === "accepted",
        }),
      });
      const result = await response.json() as { error?: string; notificationSent?: boolean; eventId?: string };
      if (!response.ok) throw new Error(result.error ?? "Unable to send the request.");
      window.dispatchEvent(new CustomEvent("brisk:meta-event", { detail: { event: "Schedule", eventId: result.eventId } }));
      setMessage(
        result.notificationSent
          ? "Your consultation request is in. Our team will confirm the time by email."
          : "Your request was saved. Team email notifications will start after the Resend sender domain is verified.",
      );
      form.reset();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to send the request.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form noValidate onSubmit={submit} className="space-y-5">
      <div className="absolute -left-[10000px]" aria-hidden="true">
        <label htmlFor="booking-website">Leave this field empty</label>
        <input id="booking-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="font-body text-sm text-brisk-ink">Name
          <input name="name" required maxLength={120} autoComplete="name" className="mt-1 w-full rounded-xl border border-brisk-ink/15 px-4 py-3" />
        </label>
        <label className="font-body text-sm text-brisk-ink">Email
          <input name="email" type="email" required maxLength={254} autoComplete="email" className="mt-1 w-full rounded-xl border border-brisk-ink/15 px-4 py-3" />
        </label>
        <label className="font-body text-sm text-brisk-ink">Company (optional)
          <input name="company" maxLength={160} autoComplete="organization" className="mt-1 w-full rounded-xl border border-brisk-ink/15 px-4 py-3" />
        </label>
        <label className="font-body text-sm text-brisk-ink">Phone (optional)
          <input name="phone" type="tel" maxLength={40} autoComplete="tel" className="mt-1 w-full rounded-xl border border-brisk-ink/15 px-4 py-3" />
        </label>
        <label className="font-body text-sm text-brisk-ink">Preferred date
          <input name="preferredDate" type="date" required min={todayInPakistan()} className="mt-1 w-full rounded-xl border border-brisk-ink/15 px-4 py-3" />
        </label>
        <label className="font-body text-sm text-brisk-ink">Preferred time (PKT)
          <input name="preferredTime" required maxLength={80} placeholder="e.g. 2:00 PM–4:00 PM" className="mt-1 w-full rounded-xl border border-brisk-ink/15 px-4 py-3" />
        </label>
      </div>
      <label className="block font-body text-sm text-brisk-ink">What would you like to discuss? (optional)
        <textarea name="details" rows={4} maxLength={2000} className="mt-1 w-full rounded-xl border border-brisk-ink/15 px-4 py-3" />
      </label>
      <p className="text-xs leading-relaxed text-brisk-steel">This is a preferred-time request, not a confirmed calendar reservation. BRISK will confirm availability by email.</p>
      <button disabled={isSubmitting} className="rounded-full bg-brisk-cyan px-6 py-3 text-sm font-semibold text-brisk-ink disabled:opacity-60">
        {isSubmitting ? "Sending request..." : "Request free consultation"}
      </button>
      {message && <p role="status" aria-live="polite" className="text-sm text-brisk-ink">{message}</p>}
    </form>
  );
}
