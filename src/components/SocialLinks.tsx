export default function SocialLinks({
  className = "",
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  const links = [
    {
      href: "https://linkedin.com/company/brisk-cyber",
      label: "LinkedIn",
      accent: "#0A66C2",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 18V9.84H5.63V18h2.71ZM6.98 8.73a1.57 1.57 0 1 0 0-3.14 1.57 1.57 0 0 0 0 3.14ZM18.38 18v-4.47c0-2.4-1.28-3.52-2.99-3.52a2.58 2.58 0 0 0-2.33 1.28V9.84h-2.71V18h2.71v-4.03c0-1.06.2-2.08 1.51-2.08 1.29 0 1.31 1.2 1.31 2.15V18h2.5Z" />
        </svg>
      ),
    },
    {
      href: "https://www.instagram.com/cyber_brisk/",
      label: "Instagram",
      accent: "#E4405F",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
          <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="17.5" cy="6.8" r="1.1" fill="currentColor" />
        </svg>
      ),
    },
    {
      href: "https://www.facebook.com/share/1CMHS6aqz7/",
      label: "Facebook",
      accent: "#1877F2",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
          <path d="M13.2 21v-8.2H16l.4-3.2h-3.2v-2c0-.9.3-1.5 1.6-1.5h1.7V3.2c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.2H7v3.2h2.8V21h3.4Z" />
        </svg>
      ),
    },
  ];

  return (
    <nav aria-label="BRISK social media" className={className}>
      <ul className="flex items-center gap-3">
        {links.map(({ href, label, accent, icon }) => (
          <li key={label} className="group relative">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`BRISK on ${label}`}
              className={`relative isolate flex h-11 w-11 items-center justify-center rounded-[15px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brisk-cyan ${
                variant === "dark" ? "text-white" : "text-brisk-ink"
              }`}
            >
              {[0, 1, 2, 3].map((layer) => (
                <span
                  key={layer}
                  aria-hidden="true"
                  className={`absolute inset-0 rounded-[15px] border transition duration-300 ${
                    [
                      "group-hover:-translate-x-1 group-hover:translate-y-1",
                      "group-hover:-translate-x-2 group-hover:translate-y-2",
                      "group-hover:-translate-x-3 group-hover:translate-y-3",
                      "group-hover:-translate-x-4 group-hover:translate-y-4",
                    ][layer]
                  } group-hover:rotate-[-25deg] ${
                    layer === 0 ? "opacity-30" : "opacity-0 group-hover:opacity-70"
                  }`}
                  style={{
                    borderColor: accent,
                    transitionDelay: `${layer * 35}ms`,
                  }}
                />
              ))}
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 origin-bottom scale-y-0 rounded-[15px] transition-transform duration-300 group-hover:scale-y-100"
                style={{ backgroundColor: accent }}
              />
              <span className="relative z-10 flex h-5 w-5 items-center justify-center">
                {icon}
              </span>
            </a>
            <span className="pointer-events-none absolute left-1/2 top-full z-20 mt-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#212121] px-2 py-1 font-body text-[10px] text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
              {label}
            </span>
          </li>
        ))}
      </ul>
    </nav>
  );
}
