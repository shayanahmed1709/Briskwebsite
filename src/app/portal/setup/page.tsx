import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Client Portal Setup",
  description: "BRISK client portal setup information.",
  path: "/portal/setup",
  robots: { index: false, follow: false },
});

export default function PortalSetupPage() {
  return (
    <main className="min-h-[70vh] bg-brisk-mist px-6 py-28">
      <section className="mx-auto max-w-xl rounded-3xl bg-white p-8 shadow-xl">
        <h1 className="text-3xl font-bold text-brisk-ink">Portal setup required</h1>
        <p className="mt-4 text-sm leading-relaxed text-brisk-steel">
          The secure client portal is not connected yet. BRISK must configure Supabase and apply the database migration before accounts can be created.
        </p>
      </section>
    </main>
  );
}
