import Image from "next/image";
import TextAnimate from "@/components/ui/TextAnimate";
import { contactDetails } from "@/data/siteContent";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "Read how BRISK handles information shared through its website and contact channels.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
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
          <TextAnimate>Privacy Policy</TextAnimate>
        </h1>
        <p className="mt-3 font-body text-sm text-brisk-steel">
          Effective Date: 1 January 2026
        </p>
        <p className="mt-8 font-body text-base leading-relaxed text-brisk-steel">
          BRISK (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting your privacy. This
          Privacy Policy explains what information we collect when you visit
          our website or engage our services, how we use it, and your rights
          regarding that information.
        </p>

        <div className="mt-10 space-y-8">
          <section>
            <h2 className="font-display text-lg font-bold uppercase text-brisk-ink">
              1. Information We Collect
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-brisk-steel">
              Information you provide may include your name, email, phone,
              company, service interest, project details, preferred consultation
              time, and client portal account details. Contact and booking
              requests are stored securely in our hosted database. Newsletter
              addresses are stored only after you opt in. Our client portal
              uses authentication cookies to keep accounts secure.
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold uppercase text-brisk-ink">
              2. How We Use Your Information
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-brisk-steel">
              We use information you send us to respond to inquiries, provide
              and improve cybersecurity and digital product services, share
              relevant service updates when requested, comply with legal
              obligations, and protect the security of our systems and clients.
              We do not sell personal information.
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold uppercase text-brisk-ink">
              3. How We Share Your Information
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-brisk-steel">
              We use hosting, database, authentication, and email providers to
              operate the website and respond to requests. Optional Meta
              analytics/advertising events are disabled unless configured and
              you consent. We do not sell personal information.
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold uppercase text-brisk-ink">
              4. Data Retention
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-brisk-steel">
              We retain requests and account information while needed to respond
              to inquiries, provide services, and meet legal obligations.
              We remove newsletter addresses when you withdraw consent. You may
              also request access, correction, or deletion by contacting us.
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold uppercase text-brisk-ink">
              5. Cookies and Browser Storage
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-brisk-steel">
              Secure sign-in uses essential authentication storage. Optional
              Meta analytics are loaded only after consent and only when a
              Pixel ID is configured. Your choice is saved in local browser
              storage. You can reopen Cookie Preferences in the website footer
              at any time to change your choice.
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold uppercase text-brisk-ink">
              6. Security
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-brisk-steel">
              We implement technical and organizational measures to protect
              personal information. No method of internet transmission is
              completely secure, and we cannot guarantee absolute security.
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold uppercase text-brisk-ink">
              7. Your Rights
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-brisk-steel">
              Depending on your location, you may have the right to access,
              correct, delete, or restrict processing of your personal
              information, or withdraw consent. Contact us to exercise these
              rights.
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold uppercase text-brisk-ink">
              8. Children&apos;s Privacy
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-brisk-steel">
              Our website and services are not directed at individuals under
              the age of 16. We do not knowingly collect personal information
              from minors.
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold uppercase text-brisk-ink">
              9. Changes to This Policy
            </h2>
            <p className="mt-3 font-body text-sm leading-relaxed text-brisk-steel">
              We may update this policy from time to time. We will update the
              effective date when changes are posted.
            </p>
          </section>
          <section>
            <h2 className="font-display text-lg font-bold uppercase text-brisk-ink">
              10. Contact Us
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
