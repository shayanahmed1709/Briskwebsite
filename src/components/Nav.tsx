"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ActionLink from "./ActionLink";

const links = [
  { id: "home", label: "Home", href: "/#home" },
  { id: "about", label: "About", href: "/about" },
  { id: "services", label: "Services", href: "/services" },
  { id: "case-studies", label: "Case Studies", href: "/case-studies" },
  { id: "industries", label: "Industries", href: "/industries" },
  { id: "threat-intelligence", label: "Threat Intelligence", href: "/threat-intelligence" },
  { id: "case-study-cta", label: "Case Study", href: "/case-studies" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const lightPage = pathname.startsWith("/portal") ||
    pathname.startsWith("/admin") ||
    ["/book-assessment", "/privacy-policy", "/terms", "/thank-you"].includes(pathname);
  const darkHeader = scrolled || lightPage;

  useEffect(() => {
    if (!hoveredLink || !indicatorRef.current) {
      if (indicatorRef.current) indicatorRef.current.style.opacity = "0";
      return;
    }
    const index = links.findIndex((link) => link.id === hoveredLink);
    const activeLink = linkRefs.current[index];
    if (!activeLink) return;
    indicatorRef.current.style.left = `${activeLink.offsetLeft}px`;
    indicatorRef.current.style.width = `${activeLink.offsetWidth}px`;
    indicatorRef.current.style.opacity = "1";
  }, [hoveredLink]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && isMenuOpen) {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 w-full"
      animate={{
        backgroundColor: darkHeader
          ? "rgba(255,255,255,0.78)"
          : "rgba(255,255,255,0)",
      }}
      transition={{ duration: 0.3 }}
      style={{
        backdropFilter: darkHeader ? "blur(16px)" : "blur(0px)",
        WebkitBackdropFilter: darkHeader ? "blur(16px)" : "blur(0px)",
        borderBottom: darkHeader
          ? "1px solid rgba(11,27,51,0.06)"
          : "1px solid transparent",
        boxShadow: darkHeader ? "0 8px 30px rgba(11,27,51,0.05)" : "none",
      }}
    >
      <nav aria-label="Main navigation" className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between px-6 md:px-10">
        <Link href="/#home" aria-label="BRISK home" className="shrink-0">
          <Image
            src={darkHeader
              ? "/logo/logo-primary-transparent-dark.svg"
              : "/logo/logo-primary-transparent-light.svg"}
            alt="BRISK"
            width={220}
            height={56}
            priority
            className="h-10 w-auto"
          />
        </Link>

        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-5 xl:flex">
          {links.map((link, index) => (
            <li key={link.id}>
              <Link
                ref={(element) => { linkRefs.current[index] = element; }}
                href={link.href}
                onMouseEnter={() => setHoveredLink(link.id)}
                onMouseLeave={() => setHoveredLink(null)}
                className={`font-body text-[13px] font-medium transition-colors duration-200 hover:text-brisk-cyan ${
                  darkHeader ? "text-brisk-ink/70" : "text-white/70"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <div
            ref={indicatorRef}
            aria-hidden="true"
            style={{
              position: "absolute",
              bottom: "-4px",
              height: "2px",
              background: "#00C2FF",
              borderRadius: "999px",
              transition: "all 250ms cubic-bezier(0.16, 1, 0.3, 1)",
              boxShadow: "0 0 8px rgba(0,194,255,0.6)",
              pointerEvents: "none",
              opacity: 0,
            }}
          />
        </ul>

        <div className="flex items-center gap-3">
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMenuOpen((open) => !open)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setIsMenuOpen(false);
            }}
            className={`mobile-menu-button xl:hidden${darkHeader ? " mobile-menu-button--light" : ""}`}
          >
            <span className="mobile-menu-button__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="26" height="26">
                <rect x="2" y="4" width="20" height="3" rx="1.5" fill="currentColor" />
                <rect x="2" y="10.5" width="20" height="3" rx="1.5" fill="currentColor" />
                <rect x="2" y="17" width="20" height="3" rx="1.5" fill="currentColor" />
              </svg>
            </span>
            <span className="mobile-menu-button__label" aria-hidden="true">MENU</span>
          </button>
          <ActionLink
            href="/portal/signup"
            variant="glass"
            className="hidden sm:inline-flex"
            frontClassName="px-5 py-2.5 font-body text-sm font-semibold shadow-soft"
          >
            SIGN UP
          </ActionLink>
          <ActionLink
            href="/contact"
            variant="cyan"
            className="hidden sm:inline-flex"
            frontClassName="px-5 py-2.5 font-body text-sm font-semibold shadow-soft"
          >
            CONTACT
          </ActionLink>
        </div>

        <ul
          id="mobile-menu"
          className={`absolute left-0 right-0 top-[72px] flex-col border-t border-white/10 bg-[#040f16]/95 p-4 shadow-xl backdrop-blur-xl xl:hidden ${
            isMenuOpen ? "flex" : "hidden"
          }`}
        >
          {links.map((link) => (
            <li key={link.id}>
              <Link
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="block rounded-md px-4 py-3 font-body text-sm font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brisk-cyan"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/portal/signup"
              onClick={() => setIsMenuOpen(false)}
              className="block rounded-md px-4 py-3 font-body text-sm font-semibold text-brisk-cyan transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brisk-cyan"
            >
              Sign Up
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              onClick={() => setIsMenuOpen(false)}
              className="block rounded-md px-4 py-3 font-body text-sm font-semibold text-white/90 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brisk-cyan"
            >
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </motion.header>
  );
}
