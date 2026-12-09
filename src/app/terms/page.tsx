import Image from "next/image";
import TextAnimate from "@/components/ui/TextAnimate";
import { contactDetails } from "@/data/siteContent";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Terms & Conditions",
  description:
    "Review the terms for using the BRISK website and accessing information about its services.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-brisk-mist px-6 pb-24 pt-32 md:px-10">
      <article className="mx-auto max-w-[860px]">
        <Image
          src="/logo/logo-primary-transparent-dark.svg"
          alt="BRISK"
          width={220}
          height={56}
          className="h-9 w-auto"
        />
        <h1 className="mt-4 font-display text-4xl font-bold uppercase text-brisk-ink md:text-5xl">
          <TextAnimate>Terms &amp; Conditions</TextAnimate>
        </h1>
        <p className="mt-3 font-body text-sm text-brisk-steel">
          Effective Date: 1 January 2026
        </p>
        <p className="mt-8 font-body text-base leading-relaxed text-brisk-steel">
          Company: BRISK. Location: {contactDetails.location}. By accessing or
          using the BRISK website or engaging our services, you agree to these
          Terms &amp; Conditions. If you do not agree, please do not use our
          website or services.
        </p>

        <div className="mt-10 space-y-8">
          <section>
            <h2 className="font-display text-lg font-bold uppercase text-brisk-ink">
              1. Acceptance of Terms
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-brisk-steel">
              These terms apply when you access the BRISK website or engage
              BRISK&apos;s services.
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold uppercase text-brisk-ink">
              2. Services
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-brisk-steel">
              BRISK provides cybersecurity and digital product development
              services as described on this website. The scope, deliverables,
              timeline, and pricing of an engagement are defined in a separate
              written agreement or statement of work.
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold uppercase text-brisk-ink">
              3. Use of Our Website
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-brisk-steel">
              You agree to use the website only for lawful purposes. You must
              not violate applicable laws, attempt unauthorized access,
              transmit unsolicited advertising, or damage or impair the site.
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold uppercase text-brisk-ink">
              4. Intellectual Property
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-brisk-steel">
              Website content, graphics, logos, and software belong to BRISK or
              their respective rights holders and are protected by applicable
              intellectual property laws. Client products are governed by the
              intellectual property terms in the applicable service agreement.
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold uppercase text-brisk-ink">
              5. Confidentiality
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-brisk-steel">
              BRISK treats client information as confidential and does not
              disclose client details, security findings, or project
              information without written consent, except as required by law.
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold uppercase text-brisk-ink">
              6. Disclaimer of Warranties
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-brisk-steel">
              The website is provided &quot;as is&quot;. We strive to keep
              information accurate and up to date but do not warrant
              uninterrupted, error-free access. Cybersecurity services reduce
              risk but cannot guarantee absolute security or prevent every
              incident.
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold uppercase text-brisk-ink">
              7. Limitation of Liability
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-brisk-steel">
              To the fullest extent permitted by law, BRISK is not liable for
              indirect, incidental, special, consequential, or punitive damages
              arising from use of the website or services. Liability for a
              service claim will not exceed the amount paid for the service
              giving rise to the claim.
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold uppercase text-brisk-ink">
              8. Indemnification
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-brisk-steel">
              You agree to indemnify BRISK and its employees, contractors, and
              agents against claims and expenses arising from your misuse of
              our website or services, violation of these terms, or violation
              of third-party rights.
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold uppercase text-brisk-ink">
              9. Third-Party Links
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-brisk-steel">
              BRISK is not responsible for the content, privacy practices, or
              security of third-party websites linked from this website. A
              link does not imply endorsement.
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold uppercase text-brisk-ink">
              10. Governing Law
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-brisk-steel">
              These terms are governed by the laws of Pakistan. Disputes are
              subject to the jurisdiction of the courts of Karachi, Pakistan.
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold uppercase text-brisk-ink">
              11. Changes to These Terms
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-brisk-steel">
              BRISK may update these terms at any time. Changes are effective
              when posted with an updated effective date. Continued use of the
              website or services means you accept the revised terms.
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold uppercase text-brisk-ink">
              12. Contact Us
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-brisk-steel">
              BRISK, {contactDetails.location}. Email:{" "}
              <a className="text-brisk-blue hover:text-brisk-cyan" href={`mailto:${contactDetails.email}`}>
                {contactDetails.email}
              </a>
              . Phone:{" "}
              <a className="text-brisk-blue hover:text-brisk-cyan" href={`tel:${contactDetails.phoneHref}`}>
                {contactDetails.phone}
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
