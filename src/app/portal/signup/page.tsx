import Link from "next/link";
import PortalAuthForm from "@/components/PortalAuthForm";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Request Client Portal Access",
  description: "Request secure BRISK client portal access.",
  path: "/portal/signup",
  robots: { index: false, follow: false },
});

export default function PortalSignupPage() {
  return (
    <main className="min-h-[70vh] bg-brisk-mist px-6 py-28">
      <section className="mx-auto max-w-lg rounded-3xl bg-white p-7 shadow-xl md:p-10">
        <p className="font-body text-xs font-semibold tracking-widest text-brisk-blue">BRISK CLIENT PORTAL</p>
        <h1 className="mt-3 text-3xl font-bold text-brisk-ink">Request access</h1>
        <p className="mt-3 text-sm leading-relaxed text-brisk-steel">Confirm your email, then BRISK will review and approve your account before client information becomes available.</p>
        <PortalAuthForm mode="signup" />
        <p className="mt-5 text-sm text-brisk-steel">
          Already registered? <Link className="font-semibold text-brisk-blue underline" href="/portal/login">Sign in</Link>
        </p>
      </section>
    </main>
  );
}
