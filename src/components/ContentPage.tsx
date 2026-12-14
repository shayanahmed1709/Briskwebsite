import Link from "next/link";
import TextAnimate from "@/components/ui/TextAnimate";
import InViewReveal from "@/components/ui/InViewReveal";

export type ContentCard = {
  title: string;
  tagline?: string;
  body: string;
  items?: string[];
  client?: string;
};

export type ContentSection = {
  title: string;
  body?: string;
  items?: string[];
};

type ContentPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  cards?: ContentCard[];
  sections?: ContentSection[];
  quote?: { text: string; attribution: string };
  sectionItemsTone?: "dark" | "light";
  cta?: {
    title: string;
    body: string;
    label: string;
    href?: string;
    secondaryLabel?: string;
    secondaryHref?: string;
  };
};

export default function ContentPage({
  eyebrow,
  title,
  intro,
  cards = [],
  sections = [],
  quote,
  sectionItemsTone = "dark",
  cta,
}: ContentPageProps) {
  return (
    <main className="bg-brisk-mist">
      <header className="bg-[#030508] px-6 pb-16 pt-32 text-white md:px-10 md:pb-24">
        <div className="mx-auto max-w-[1200px]">
          <p className="font-body text-xs font-semibold tracking-[0.18em] text-brisk-cyan">
            {eyebrow}
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold uppercase leading-tight md:text-6xl">
            <TextAnimate>{title}</TextAnimate>
          </h1>
          <p className="mt-6 max-w-3xl font-body text-base leading-relaxed text-white/70">
            {intro}
          </p>
        </div>
      </header>

      {(cards.length > 0 || sections.length > 0 || quote) && (
        <div className="mx-auto max-w-[1200px] space-y-14 px-6 py-16 md:px-10 md:py-24">
          {cards.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2">
              {cards.map((card) => (
                <article
                  key={card.title}
                  className="brisk-card-surface brisk-hover-card rounded-[26px] p-7 md:p-8"
                >
                  {card.client && (
                    <p className="mb-3 font-body text-xs font-semibold uppercase tracking-wide text-brisk-cyan">
                      {card.client}
                    </p>
                  )}
                  <h2 className="font-display text-xl font-bold uppercase text-white">
                    {card.title}
                  </h2>
                  {card.tagline && (
                    <p className="mt-2 font-body text-sm font-semibold text-brisk-cyan">
                      {card.tagline}
                    </p>
                  )}
                  <p className="mt-4 font-body text-sm leading-relaxed text-white/70">
                    {card.body}
                  </p>
                  {card.items && card.items.length > 0 && (
                    <ul className="mt-5 space-y-2 font-body text-sm leading-relaxed text-white/70">
                      {card.items.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="text-brisk-cyan" aria-hidden="true">+</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          )}

          {sections.map((section) => (
            <section key={section.title} className="max-w-4xl">
              <h2 className="font-display text-2xl font-bold uppercase text-brisk-ink">
                <TextAnimate>{section.title}</TextAnimate>
              </h2>
              {section.body && (
                <p className="mt-4 font-body text-base leading-relaxed text-brisk-steel">
                  {section.body}
                </p>
              )}
              {section.items && (
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {section.items.map((item) => (
                    <li
                      key={item}
                      className={`brisk-card-surface brisk-hover-card rounded-xl px-4 py-3 font-body text-sm leading-relaxed text-white/75 ${
                        sectionItemsTone === "light"
                          ? "content-section-item--light"
                          : ""
                      }`}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {quote && (
            <figure className="brisk-card-surface brisk-hover-card rounded-[28px] p-8 text-white md:p-12">
              <blockquote className="max-w-4xl font-display text-2xl font-medium leading-relaxed md:text-3xl">
                &ldquo;
                <InViewReveal>
                  <TextAnimate>{quote.text}</TextAnimate>
                </InViewReveal>
                &rdquo;
              </blockquote>
              <figcaption className="mt-5 font-body text-sm text-brisk-cyan">
                {quote.attribution}
              </figcaption>
            </figure>
          )}
        </div>
      )}

      {cta && (
        <section className="bg-[#030508] px-6 py-16 text-center text-white md:px-10 md:py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl font-bold uppercase md:text-4xl">
              <TextAnimate>{cta.title}</TextAnimate>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl font-body text-sm leading-relaxed text-white/65">
              {cta.body}
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <Link
                href={cta.href ?? "/contact"}
                className="brisk-action brisk-action--cyan inline-flex"
              >
                <span className="brisk-action__shadow" aria-hidden="true" />
                <span className="brisk-action__edge" aria-hidden="true" />
                <span className="brisk-action__front px-6 py-3 font-body text-sm font-semibold">
                  {cta.label}
                </span>
              </Link>
              {cta.secondaryLabel && (
                <Link
                  href={cta.secondaryHref ?? "/contact"}
                  className="font-body text-sm font-medium text-brisk-cyan transition-colors hover:text-white"
                >
                  {cta.secondaryLabel}
                </Link>
              )}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}