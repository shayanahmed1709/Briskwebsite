export default function SocialLinks({
  className = "",
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  const linkClass =
    variant === "dark"
      ? "border-white/20 bg-white/5 text-white hover:border-brisk-cyan hover:bg-brisk-cyan hover:text-brisk-ink"
      : "border-brisk-ink/15 bg-white/70 text-brisk-ink hover:border-brisk-cyan hover:bg-brisk-cyan";

  return (
    <nav aria-label="BRISK social media" className={className}>
      <ul className="flex items-center gap-3">
        <li>
          <a
            href="https://www.instagram.com/cyber_brisk/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="BRISK on Instagram"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brisk-cyan ${linkClass}`}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
              <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="17.5" cy="6.8" r="1.1" fill="currentColor" />
            </svg>
          </a>
        </li>
        <li>
          <a
            href="https://www.facebook.com/share/1CMHS6aqz7/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="BRISK on Facebook"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brisk-cyan ${linkClass}`}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
              <path d="M13.2 21v-8.2H16l.4-3.2h-3.2v-2c0-.9.3-1.5 1.6-1.5h1.7V3.2c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.2H7v3.2h2.8V21h3.4Z" />
            </svg>
          </a>
        </li>
      </ul>
    </nav>
  );
}
