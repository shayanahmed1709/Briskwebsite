"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import SmoothInput from "@/components/SmoothInput";
import SocialLinks from "@/components/SocialLinks";
import { contactDetails } from "@/data/siteContent";

const exploreLinks = [
  { href: "/about", label: "ABOUT" },
  { href: "/services", label: "CYBERSECURITY" },
  { href: "/digital-products", label: "DIGITAL PRODUCTS" },
  { href: "/industries", label: "INDUSTRIES" },
  { href: "/threat-intelligence", label: "THREAT INTELLIGENCE" },
  { href: "/case-studies", label: "CASE STUDIES" },
  { href: "/contact", label: "CONTACT" },
];

function ExploreLinks({ className }: { className: string }) {
  return (
    <ul className={className}>
      {exploreLinks.map(({ href, label }) => (
        <li key={href}>
          <Link href={href}>{label}</Link>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error" | "">("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) {
      setMessageType("error");
      setMessage("Enter a valid email address and consent to updates.");
      return;
    }

    const formData = new FormData(form);
    const email = String(formData.get("email") ?? "").trim();
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          consent: formData.get("newsletter-consent") === "on",
        }),
      });
      const result = (await response.json()) as { success?: boolean; error?: string };
      if (!response.ok) throw new Error(result.error ?? "Unable to save your subscription.");
      setMessageType("success");
      setMessage("You're subscribed to BRISK updates.");
      form.reset();
    } catch (error) {
      setMessageType("error");
      setMessage(
        error instanceof Error
          ? error.message
          : `We couldn't save your subscription. Contact ${contactDetails.email}.`,
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <footer className="bg-[#030508] text-white">
      <div className="mx-auto grid max-w-[1320px] grid-cols-2 gap-x-5 gap-y-6 px-6 py-8 md:gap-8 md:px-10 md:py-12 lg:grid-cols-[1.2fr_1.35fr_0.75fr_1.35fr]">
        <div className="col-span-2 min-w-0 md:col-span-1">
          <Link
            href="/#home"
            aria-label="BRISK home"
            className="inline-flex items-center"
          >
            <Image
              src="/logo/logo-primary-transparent-light.svg"
              alt="BRISK"
              width={220}
              height={56}
              className="h-10 w-auto"
            />
          </Link>
          <p className="mt-4 max-w-xs font-body text-sm leading-relaxed text-white/65">
            Cybersecurity and digital product development for organizations
            ready to move forward with confidence.
          </p>
        </div>

        <div className="min-w-0">
          <div className="brisk-footer-explore-desktop">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wide">
              Explore
            </h2>
            <nav className="mt-3" aria-label="Explore pages">
              <ExploreLinks className="brisk-footer-explore__links grid grid-cols-3 gap-x-3 gap-y-1" />
            </nav>
          </div>
          <details className="brisk-footer-explore brisk-footer-explore--mobile">
            <summary>
              <span className="font-display text-sm font-semibold uppercase tracking-wide">
                Explore
              </span>
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
              >
                <path
                  d="m3 5 4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </summary>
            <nav
              className="brisk-footer-explore__tooltip"
              aria-label="Explore pages"
            >
              <ExploreLinks className="brisk-footer-explore__links grid grid-cols-2 gap-1" />
            </nav>
          </details>
        </div>

        <div className="min-w-0">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wide">
            Connect
          </h2>
          <div className="mt-3 flex flex-col gap-1">
            <a
              href={`mailto:${contactDetails.email}`}
              className="break-all font-body text-xs text-white/65 transition-colors hover:text-white"
            >
              {contactDetails.email}
            </a>
            <a
              href={`tel:${contactDetails.phoneHref}`}
              className="font-body text-xs text-white/65 transition-colors hover:text-white"
            >
              {contactDetails.phone}
            </a>
          </div>
          <p className="mt-1 font-body text-xs text-white/65">{contactDetails.location}</p>
          <SocialLinks className="mt-4" />
        </div>

        <div className="col-span-2 min-w-0 md:col-span-1">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wide">
            Get email updates
          </h2>
          <p className="mt-3 font-body text-sm leading-relaxed text-white/65">
            Request occasional news about security and digital development.
          </p>
          <form
            noValidate
            onSubmit={handleSubscribe}
            className="mt-4 space-y-3"
          >
            <label className="sr-only" htmlFor="footer-email">
              Your email address
            </label>
            <div className="flex min-w-0 gap-2">
              <SmoothInput
                id="footer-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Enter your email"
                required
                wrapperClassName="min-w-0 flex-1"
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="brisk-action brisk-action--cyan inline-flex shrink-0"
              >
                <span className="brisk-action__shadow" aria-hidden="true" />
                <span className="brisk-action__edge" aria-hidden="true" />
                <span className="brisk-action__front px-4 py-3 font-body text-xs font-semibold">
                  {isSubmitting ? "SENDING..." : "SUBSCRIBE"}
                </span>
              </button>
            </div>
            <label className="flex items-start gap-2 font-body text-[11px] leading-relaxed text-white/65">
              <input
                type="checkbox"
                name="newsletter-consent"
                required
                className="mt-0.5 accent-[#00c2ff]"
              />
              I agree to receive occasional BRISK updates. I can withdraw consent by contacting BRISK.
            </label>
          </form>
          <p
            role={messageType === "error" ? "alert" : message ? "status" : undefined}
            aria-live={messageType === "error" ? "assertive" : "polite"}
            className={`mt-2 min-h-5 font-body text-xs ${
              messageType === "error" ? "text-red-300" : "text-white/55"
            }`}
          >
            {message || "Your email is stored only after you opt in to updates."}
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-3 px-6 py-4 font-body text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:gap-4 md:px-10 md:py-5">
          <p>© {new Date().getFullYear()} BRISK. ALL RIGHTS RESERVED.</p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              <li><Link className="transition-colors hover:text-white" href="/privacy-policy">PRIVACY POLICY</Link></li>
              <li><Link className="transition-colors hover:text-white" href="/terms">TERMS &amp; CONDITIONS</Link></li>
              <li><button type="button" className="transition-colors hover:text-white" onClick={() => window.dispatchEvent(new Event("brisk:open-consent"))}>COOKIE PREFERENCES</button></li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
