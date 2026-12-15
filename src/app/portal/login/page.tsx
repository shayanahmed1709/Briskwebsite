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
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const { error, next } = await searchParams;
  const isAdminLogin =
    next === "/admin" || next === "/portal/admin";
  const nextPath = isAdminLogin ? "/admin" : "/portal";

  return (
    <main className="min-h-[70vh] bg-brisk-mist px-6 py-28">
      <section className="mx-auto max-w-lg rounded-3xl bg-white p-7 shadow-xl md:p-10">
        <p className="font-body text-xs font-semibold tracking-widest text-brisk-blue">
          {isAdminLogin ? "BRISK ADMINISTRATION" : "BRISK CLIENT PORTAL"}
        </p>
        <h1 className="mt-3 text-3xl font-bold text-brisk-ink">
          {isAdminLogin ? "Administrator sign in" : "Sign in"}
        </h1>
        {isAdminLogin && (
          <p className="mt-3 text-sm leading-relaxed text-brisk-steel">
            Use the approved administrator account created in Supabase. Administrator accounts are not created through client signup.
          </p>
        )}
        {error === "confirmation" && <p role="alert" className="mt-4 text-sm text-red-700">We couldn’t confirm that sign-in link. Please request a new confirmation email.</p>}
        <PortalAuthForm mode="login" nextPath={nextPath} />
        {!isAdminLogin && (
          <p className="mt-5 text-sm text-brisk-steel">
            New client? <Link className="font-semibold text-brisk-blue underline" href="/portal/signup">Request access</Link>
          </p>
        )}
      </section>
    </main>
  );
}
