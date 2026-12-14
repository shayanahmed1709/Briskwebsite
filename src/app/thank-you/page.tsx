import Link from "next/link";
import { contactDetails } from "@/data/siteContent";
import TextAnimate from "@/components/ui/TextAnimate";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Thank You",
  description: "Thank you for your interest in BRISK.",
  path: "/thank-you",
  robots: { index: false, follow: false },
});

export default function ThankYouPage() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-brisk-mist px-6 py-24 text-center">
      <div className="max-w-xl">
        <p className="font-body text-xs font-semibold tracking-[0.18em] text-brisk-cyan">
          THANK YOU
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold uppercase text-brisk-ink sm:text-6xl">
          <TextAnimate>We appreciate your interest.</TextAnimate>
        </h1>
        <p className="mt-5 font-body text-base leading-relaxed text-brisk-steel">
          If you prepared a message through our contact form, please send it
          from your email app so our team receives your inquiry.
        </p>
        <a
          href={`mailto:${contactDetails.email}`}
          className="mt-7 inline-flex font-body text-sm font-semibold text-brisk-blue transition-colors hover:text-brisk-cyan"
        >
          {contactDetails.email}
        </a>
        <div>
          <Link
            href="/"
            className="mt-8 inline-flex rounded-full bg-brisk-ink px-6 py-3 font-body text-sm font-semibold text-white transition-colors hover:bg-brisk-steel"
          >
            Return home
          </Link>
        </div>
      </div>
    </main>
  );
}
