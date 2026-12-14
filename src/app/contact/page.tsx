import ContactForm from "@/components/ContactForm";
import SocialLinks from "@/components/SocialLinks";
import { contactDetails } from "@/data/siteContent";
import TextAnimate from "@/components/ui/TextAnimate";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Get In Touch",
  description:
    "Contact BRISK for cybersecurity services, custom digital products, and a free security assessment.",
  path: "/contact",
});

type ContactPageProps = {
  searchParams?: Promise<{
    service?: string | string[];
  }>;
};

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const resolvedSearchParams = await searchParams;
  const defaultService =
    resolvedSearchParams?.service === "assessment"
      ? "Cybersecurity Assessment"
      : "";

  return (
    <main className="bg-brisk-mist">
      <header className="bg-[#030508] px-6 pb-10 pt-28 text-white md:px-10 md:pb-14 md:pt-32">
        <div className="mx-auto max-w-[1200px]">
          <p className="font-body text-xs font-semibold tracking-[0.18em] text-brisk-cyan">
            GET IN TOUCH
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold uppercase leading-tight md:text-6xl">
            <TextAnimate>Ready to build and secure what&apos;s next?</TextAnimate>
          </h1>
          <p className="mt-5 max-w-2xl font-body text-sm leading-relaxed text-white/70 md:text-base">
            Tell us what you&apos;re working toward. We&apos;ll help you find a
            practical next step - no sales pressure, no jargon.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-[1200px] px-6 py-8 md:px-10 md:py-12">
        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.7fr)] lg:gap-7">
          <section
            id="contact-form"
            className="scroll-mt-28 rounded-[24px] border border-brisk-ink/10 bg-white p-5 shadow-[0_16px_40px_rgba(8,11,18,0.08)] sm:p-7 md:rounded-[28px] md:p-9"
          >
            <p className="font-body text-[10px] font-semibold uppercase tracking-[0.16em] text-brisk-blue">
              01 / SEND A MESSAGE
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold uppercase text-brisk-ink">
              Start a conversation
            </h2>
            <p className="mt-2 max-w-xl font-body text-sm leading-relaxed text-brisk-steel">
              Share your goals and timeline. Your request will be sent securely
              to the BRISK team, who will follow up with you.
            </p>
            <ContactForm defaultService={defaultService} />
          </section>

          <aside className="rounded-[24px] border border-brisk-cyan/20 bg-brisk-sky p-5 sm:p-7 md:rounded-[28px] md:p-8">
            <p className="font-body text-[10px] font-semibold uppercase tracking-[0.16em] text-brisk-blue">
              02 / CONTACT DIRECTLY
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold uppercase text-brisk-ink">
              Talk to our team
            </h2>

            <address className="mt-6 not-italic">
              <div className="border-b border-brisk-ink/10 pb-4">
                <p className="font-body text-[10px] font-semibold uppercase tracking-[0.14em] text-brisk-steel">
                  Email
                </p>
                <a
                  className="mt-1 block break-all font-body text-sm font-medium text-brisk-ink transition-colors hover:text-brisk-blue"
                  href={`mailto:${contactDetails.email}`}
                >
                  {contactDetails.email}
                </a>
              </div>
              <div className="border-b border-brisk-ink/10 py-4">
                <p className="font-body text-[10px] font-semibold uppercase tracking-[0.14em] text-brisk-steel">
                  Phone / WhatsApp
                </p>
                <a
                  className="mt-1 inline-block font-body text-sm font-medium text-brisk-ink transition-colors hover:text-brisk-blue"
                  href={`tel:${contactDetails.phoneHref}`}
                >
                  {contactDetails.phone}
                </a>
              </div>
              <div className="grid gap-4 pt-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <div>
                  <p className="font-body text-[10px] font-semibold uppercase tracking-[0.14em] text-brisk-steel">
                    Location
                  </p>
                  <p className="mt-1 font-body text-sm text-brisk-ink">
                    {contactDetails.location}
                  </p>
                </div>
                <div>
                  <p className="font-body text-[10px] font-semibold uppercase tracking-[0.14em] text-brisk-steel">
                    Response time
                  </p>
                  <p className="mt-1 font-body text-sm text-brisk-ink">
                    {contactDetails.responseTime}
                  </p>
                </div>
              </div>
            </address>

            <a
              href={contactDetails.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-brisk-ink px-5 py-3 font-body text-sm font-semibold text-white transition-colors hover:bg-brisk-blue"
            >
              Message us on WhatsApp <span aria-hidden="true" className="ml-2">-&gt;</span>
            </a>
            <SocialLinks className="mt-5" variant="light" />
            <p className="mt-4 font-body text-xs leading-relaxed text-brisk-steel">
              {contactDetails.hours}
            </p>
          </aside>
        </div>

        <section className="mt-5 flex flex-col gap-4 rounded-[24px] bg-[#030508] p-5 text-white sm:flex-row sm:items-center sm:justify-between sm:p-7 md:mt-7 md:rounded-[28px] md:p-8">
          <div>
            <p className="font-body text-[10px] font-semibold uppercase tracking-[0.16em] text-brisk-cyan">
              NEED A CLEAR STARTING POINT?
            </p>
            <h2 className="mt-2 font-display text-xl font-bold uppercase">
              Request a free security assessment
            </h2>
            <p className="mt-2 max-w-2xl font-body text-sm leading-relaxed text-white/65">
              We&apos;ll review your environment and explain practical next
              steps, with no commitment required.
            </p>
          </div>
          <a
            href="/book-assessment"
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-brisk-cyan px-5 py-3 font-body text-sm font-semibold text-brisk-ink transition-colors hover:bg-white"
          >
            Request assessment <span aria-hidden="true" className="ml-2">-&gt;</span>
          </a>
        </section>
      </div>
    </main>
  );
}
