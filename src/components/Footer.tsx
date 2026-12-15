"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import SmoothInput from "@/components/SmoothInput";
import SocialLinks from "@/components/SocialLinks";
import { contactDetails } from "@/data/siteContent";

const socialLayerOffsets = [
  "group-hover:-translate-x-1 group-hover:translate-y-1",
  "group-hover:-translate-x-2 group-hover:translate-y-2",
  "group-hover:-translate-x-3 group-hover:translate-y-3",
  "group-hover:-translate-x-4 group-hover:translate-y-4",
];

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

function SocialIconLink({
  href,
  label,
  accent,
  children,
}: {
  href: string;
  label: string;
  accent: string;
  children: ReactNode;
}) {
  return (
    <li className="group relative">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`BRISK on ${label}`}
        className="relative isolate flex h-11 w-11 items-center justify-center rounded-[15px] text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brisk-cyan"
      >
        {[0, 1, 2, 3].map((layer) => (
          <span
            key={layer}
            aria-hidden="true"
            className={`absolute inset-0 rounded-[15px] border transition duration-300 ${socialLayerOffsets[layer]} group-hover:rotate-[-25deg] ${
              layer === 0 ? "opacity-30" : "opacity-0 group-hover:opacity-70"
            }`}
            style={{ borderColor: accent, transitionDelay: `${layer * 35}ms` }}
          />
        ))}
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 origin-bottom scale-y-0 rounded-[15px] transition-transform duration-300 group-hover:scale-y-100"
          style={{ backgroundColor: accent }}
        />
        <span className="relative z-10 flex h-5 w-5 items-center justify-center">
          {children}
        </span>
      </a>
      <span className="pointer-events-none absolute left-1/2 top-full z-20 mt-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#212121] px-2 py-1 font-body text-[10px] text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
        {label}
      </span>
    </li>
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
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-x-5 gap-y-6 px-6 py-8 md:gap-8 md:px-10 md:py-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1.4fr]">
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
              <ExploreLinks className="brisk-footer-explore__links grid grid-cols-2 gap-x-3 gap-y-1" />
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
          <ul className="mt-4 flex items-center gap-4">
            <SocialIconLink
              href="https://linkedin.com/company/brisk-cyber"
              label="LinkedIn"
              accent="#0A66C2"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 18V9.84H5.63V18h2.71ZM6.98 8.73a1.57 1.57 0 1 0 0-3.14 1.57 1.57 0 0 0 0 3.14ZM18.38 18v-4.47c0-2.4-1.28-3.52-2.99-3.52a2.58 2.58 0 0 0-2.33 1.28V9.84h-2.71V18h2.71v-4.03c0-1.06.2-2.08 1.51-2.08 1.29 0 1.31 1.2 1.31 2.15V18h2.5Z" />
              </svg>
            </SocialIconLink>
            <SocialIconLink
              href="https://github.com/shayanahmed1709/Briskwebsite"
              label="GitHub"
              accent="#00C2FF"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.65-1.24-1.65-1.01-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.2 3.26.92.1-.73.39-1.2.71-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.11-.28-.5-1.42.11-2.95 0 0 .94-.3 3.06 1.14a10.6 10.6 0 0 1 5.57 0c2.12-1.44 3.06-1.14 3.06-1.14.61 1.53.22 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.29-2.61 5.23-5.1 5.51.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
            </SocialIconLink>
          </ul>
          <SocialLinks className="mt-3" />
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
        <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-6 py-4 font-body text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between sm:gap-4 md:px-10 md:py-5">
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
