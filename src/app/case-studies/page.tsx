import Link from "next/link";
import CaseStudiesStack from "@/components/CaseStudiesStack";
import TextAnimate from "@/components/ui/TextAnimate";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Case Studies",
  description:
    "See how BRISK helped retail, e-commerce, and logistics teams strengthen security and operations.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <main className="bg-brisk-mist">
      <header className="bg-[#030508] px-6 pb-16 pt-32 text-white md:px-10 md:pb-24">
        <div className="mx-auto max-w-[1200px]">
          <p className="font-body text-xs font-semibold tracking-[0.18em] text-brisk-cyan">
            CASE STUDIES
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold uppercase leading-tight md:text-6xl">
            <TextAnimate>Outcomes that speak in metrics.</TextAnimate>
          </h1>
          <p className="mt-6 max-w-3xl font-body text-base leading-relaxed text-white/70">
            Real problems. Real clients. Real results. Every engagement below
            represents a business that trusted BRISK and walked away more
            protected, more efficient, or better equipped to grow.
          </p>
        </div>
      </header>
      <CaseStudiesStack />
      <section className="bg-[#030508] px-6 py-16 text-center text-white md:px-10">
        <h2 className="font-display text-3xl font-bold uppercase">
          <TextAnimate>Ready to become a case study?</TextAnimate>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl font-body text-sm leading-relaxed text-white/65">
          Every BRISK engagement starts with a conversation. Tell us your
          challenge and we&apos;ll tell you how we&apos;d solve it.
        </p>
        <Link
          href="/contact"
          className="brisk-action brisk-action--cyan mt-7 inline-flex"
        >
          <span className="brisk-action__shadow" aria-hidden="true" />
          <span className="brisk-action__edge" aria-hidden="true" />
          <span className="brisk-action__front px-6 py-3 font-body text-sm font-semibold">
            Start the Conversation
          </span>
        </Link>
      </section>
    </main>
  );
}