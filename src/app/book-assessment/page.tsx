import BookingForm from "@/components/BookingForm";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Book a Free Security Assessment",
  description: "Request a free cybersecurity consultation with BRISK.",
  path: "/book-assessment",
});

export default function BookAssessmentPage() {
  return (
    <main className="min-h-screen bg-brisk-mist px-5 py-28 md:px-10">
      <section className="mx-auto max-w-3xl rounded-3xl bg-white p-6 shadow-xl sm:p-9">
        <p className="font-body text-xs font-semibold tracking-widest text-brisk-blue">FREE CONSULTATION</p>
        <h1 className="mt-3 text-3xl font-bold text-brisk-ink md:text-5xl">Request a security assessment</h1>
        <p className="mt-4 text-sm leading-relaxed text-brisk-steel">Tell us when you prefer to talk. This is a request, not a confirmed booking; our team will email you to confirm an available time.</p>
        <div className="mt-7"><BookingForm /></div>
      </section>
    </main>
  );
}
