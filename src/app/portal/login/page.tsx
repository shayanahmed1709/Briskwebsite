import Link from "next/link";
import PortalAuthForm from "@/components/PortalAuthForm";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Client Portal Sign In",
  description: "Secure sign-in for BRISK clients.",
  path: "/portal/login",
  robots: { index: false, follow: false },
});

export default async function PortalLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <main className="min-h-[70vh] bg-brisk-mist px-6 py-28">
      <section className="mx-auto max-w-lg rounded-3xl bg-white p-7 shadow-xl md:p-10">
        <p className="font-body text-xs font-semibold tracking-widest text-brisk-blue">BRISK CLIENT PORTAL</p>
        <h1 className="mt-3 text-3xl font-bold text-brisk-ink">Sign in</h1>
        {error === "confirmation" && <p role="alert" className="mt-4 text-sm text-red-700">We couldn’t confirm that sign-in link. Please request a new confirmation email.</p>}
        <PortalAuthForm mode="login" />
        <p className="mt-5 text-sm text-brisk-steel">
          New client? <Link className="font-semibold text-brisk-blue underline" href="/portal/signup">Request access</Link>
        </p>
      </section>
    </main>
  );
}
