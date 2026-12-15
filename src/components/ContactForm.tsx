"use client";

import { useState, type FormEvent } from "react";
import SmoothInput from "@/components/SmoothInput";

type ContactFormProps = {
  defaultService?: string;
};

export default function ContactForm({ defaultService = "" }: ContactFormProps) {
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error" | "">("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.reportValidity()) {
      setMessageType("error");
      setMessage("Please check the required fields and enter a valid email address.");
      return;
    }

    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const company = String(formData.get("company") ?? "").trim();
    const need = String(formData.get("need") ?? "").trim();
    const details = String(formData.get("details") ?? "").trim();
    const website = String(formData.get("website") ?? "");
    const analyticsConsent = window.localStorage.getItem("brisk-analytics-consent") === "accepted";

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, company, service: need, details, website, analyticsConsent }),
      });
      const result = (await response.json()) as {
        success?: boolean;
        notificationSent?: boolean;
        eventId?: string;
        error?: string;
      };
      if (!response.ok) throw new Error(result.error ?? "Unable to submit your request.");

      window.dispatchEvent(
        new CustomEvent("brisk:meta-event", { detail: { event: "Lead", eventId: result.eventId } }),
      );
      setMessageType("success");
      setMessage(
        result.notificationSent
          ? "Your request was received. Our team will be in touch."
          : "Your request was safely received. Team email notifications will start after the Resend sender domain is verified.",
      );
      form.reset();
    } catch (error) {
      setMessageType("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "We couldn't submit your request. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="mt-6 space-y-4 sm:mt-7 sm:space-y-5"
    >
      <div className="absolute -left-[10000px]" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block font-body text-sm font-medium text-brisk-ink/75">
            Your name
          </label>
          <SmoothInput
            id="contact-name"
            name="name"
            autoComplete="name"
            required
            aria-label="Your name"
            wrapperClassName="border-brisk-ink/15 bg-white/70 focus-within:border-brisk-cyan"
            className="text-brisk-ink placeholder:text-brisk-steel/60"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block font-body text-sm font-medium text-brisk-ink/75">
            Email address
          </label>
          <SmoothInput
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-label="Email address"
            wrapperClassName="border-brisk-ink/15 bg-white/70 focus-within:border-brisk-cyan"
            className="text-brisk-ink placeholder:text-brisk-steel/60"
          />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-phone" className="mb-1.5 block font-body text-sm font-medium text-brisk-ink/75">
            Phone number (optional)
          </label>
          <SmoothInput
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            aria-label="Phone number (optional)"
            wrapperClassName="border-brisk-ink/15 bg-white/70 focus-within:border-brisk-cyan"
            className="text-brisk-ink"
          />
        </div>
        <div>
          <label htmlFor="contact-company" className="mb-1.5 block font-body text-sm font-medium text-brisk-ink/75">
            Company / Organization (optional)
          </label>
          <SmoothInput
            id="contact-company"
            name="company"
            autoComplete="organization"
            aria-label="Company or organization (optional)"
            wrapperClassName="border-brisk-ink/15 bg-white/70 focus-within:border-brisk-cyan"
            className="text-brisk-ink"
          />
        </div>
      </div>
      <div>
        <label htmlFor="contact-need" className="mb-1.5 block font-body text-sm font-medium text-brisk-ink/75">
          What do you need?
        </label>
        <div className="relative">
          <select
            id="contact-need"
            name="need"
            required
            defaultValue={defaultService}
            className="w-full appearance-none rounded-xl border border-brisk-ink/15 bg-white px-4 py-3.5 pr-12 font-body text-sm text-brisk-ink shadow-sm outline-none transition focus:border-brisk-cyan focus:ring-4 focus:ring-brisk-cyan/10"
          >
            <option value="" disabled>Select a service area</option>
            <optgroup label="CYBERSECURITY">
              <option value="Cybersecurity Assessment">Security posture assessment</option>
              <option value="SOC as a Service">Managed detection and response</option>
              <option value="Penetration Testing">Penetration testing</option>
              <option value="Threat Intelligence">Threat intelligence</option>
              <option value="Incident Response">Incident response</option>
            </optgroup>
            <optgroup label="DIGITAL PRODUCTS">
              <option value="Web / App Development">Web and mobile development</option>
              <option value="Custom Software / ERP">Custom software and ERP</option>
              <option value="POS System">Point-of-sale systems</option>
              <option value="Business Automation">AI and business automation</option>
            </optgroup>
            <option value="Other">Other / not sure yet</option>
          </select>
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brisk-blue"
            viewBox="0 0 16 16"
            fill="none"
          >
            <path
              d="m4 6 4 4 4-4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
      <div>
        <label htmlFor="contact-details" className="mb-1.5 block font-body text-sm font-medium text-brisk-ink/75">
          Tell us more
        </label>
        <textarea
          id="contact-details"
          name="details"
          required
          rows={4}
          className="w-full resize-y rounded-2xl border border-brisk-ink/15 bg-white/70 px-4 py-3 font-body text-sm text-brisk-ink outline-none transition-colors placeholder:text-brisk-steel/60 focus:border-brisk-cyan"
        />
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="brisk-action brisk-action--cyan inline-flex"
      >
        <span className="brisk-action__shadow" aria-hidden="true" />
        <span className="brisk-action__edge" aria-hidden="true" />
        <span className="brisk-action__front px-6 py-3 font-body text-sm font-semibold">
          {isSubmitting ? "Sending..." : "Send Message"} <span aria-hidden="true" className="ml-1">-&gt;</span>
        </span>
      </button>
      {message && (
        <p
          role={messageType === "error" ? "alert" : "status"}
          aria-live={messageType === "error" ? "assertive" : "polite"}
          className={`font-body text-sm ${messageType === "error" ? "text-red-700" : "text-emerald-700"}`}
        >
          {message}
        </p>
      )}
    </form>
  );
}
