import Link from "next/link";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Client Access Pending",
  description: "Your BRISK client access request is awaiting review.",
  path: "/portal/pending",
  robots: { index: false, follow: false },
});

export default function PortalPendingPage() {
  return (
    <main className="min-h-[70vh] bg-brisk-mist px-6 py-28">
      <section className="mx-auto max-w-xl rounded-3xl bg-white p-8 shadow-xl">
        <h1 className="text-3xl font-bold text-brisk-ink">Access pending approval</h1>
        <p className="mt-4 text-sm leading-relaxed text-brisk-steel">
          Your email must be confirmed and your client account approved by BRISK. We’ll enable your project dashboard once access is approved.
        </p>
        <Link className="mt-6 inline-flex rounded-full bg-brisk-ink px-5 py-3 text-sm font-semibold text-white" href="/">Return to BRISK</Link>
      </section>
    </main>
  );
}
