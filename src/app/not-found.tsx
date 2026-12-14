import Link from "next/link";
import TextAnimate from "@/components/ui/TextAnimate";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-brisk-mist px-6 py-24 text-center">
      <div className="max-w-xl">
        <p className="font-body text-xs font-semibold tracking-[0.18em] text-brisk-steel">
          ERROR 404
        </p>
        <h1 className="mt-4 font-display text-4xl font-bold uppercase text-brisk-ink sm:text-6xl">
          <TextAnimate>Page not found</TextAnimate>
        </h1>
        <p className="mt-5 font-body text-base leading-relaxed text-brisk-steel">
          That page may have moved or the address may be incorrect.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-brisk-ink px-6 py-3 font-body text-sm font-semibold text-white transition-colors hover:bg-brisk-steel focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brisk-cyan"
        >
          Return home
        </Link>
      </div>
    </main>
  );
}
