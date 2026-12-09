"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import ActionLink from "./ActionLink";
import TextAnimate from "@/components/ui/TextAnimate";

const cardBase = {
  position: "relative" as const,
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
  borderRadius: 22,
  padding: "16px 18px",
  boxShadow:
    "0 18px 48px rgba(11,27,51,0.14), inset 0 1px 0 rgba(255,255,255,0.5)",
};

export default function Hero() {
  const [birdPerched, setBirdPerched] = useState(false);
  const [desktopBlurLayer, setDesktopBlurLayer] = useState(false);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const updateDesktopLayer = () => setDesktopBlurLayer(desktopQuery.matches);

    updateDesktopLayer();
    desktopQuery.addEventListener("change", updateDesktopLayer);
    return () => desktopQuery.removeEventListener("change", updateDesktopLayer);
  }, []);

  return (
    <div className="hero-section relative w-full overflow-hidden border-b border-[#030508] bg-[#EAF3FB]">
      {/* Layer 1 — soften the full frame so the sharper footage has contrast. */}
      <video
        autoPlay={desktopBlurLayer}
        muted
        loop
        playsInline
        preload={desktopBlurLayer ? "auto" : "none"}
        src="/videos/hero-loop.mp4"
        aria-hidden="true"
        className="hero-video absolute inset-0 z-[1] h-full w-full scale-[1.06] object-cover object-[58%_28%] md:object-center"
        style={{ filter: "blur(12px) brightness(0.8) saturate(1.15)" }}
      />

      {/* Layer 2 — keep the watermark behind the footage and fade its lower half. */}
      <div className="hero-watermark pointer-events-none absolute inset-0 z-[2] flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{
            opacity: birdPerched ? 1 : 0,
            y: birdPerched ? -90 : 32,
          }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative w-full select-none text-center font-display"
          style={{
            fontSize: "clamp(132px, 23vw, 310px)",
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: 0.82,
          }}
          aria-hidden
        >
          <span
            className="block"
            style={{
              color: "rgba(245,252,255,0.72)",
              WebkitMaskImage:
                  "linear-gradient(to bottom, #000 0%, #000 22%, rgba(0,0,0,0.18) 48%, transparent 68%)",
              maskImage:
                  "linear-gradient(to bottom, #000 0%, #000 22%, rgba(0,0,0,0.18) 48%, transparent 68%)",
              textShadow:
                "0 0 42px rgba(0,194,255,0.42), 0 3px 12px rgba(8,11,18,0.28)",
              WebkitTextStroke: "1px rgba(255,255,255,0.16)",
            }}
          >
            BRISK
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 block"
            style={{
              color: "rgba(245,252,255,0.16)",
              filter: "blur(7px)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 32%, rgba(0,0,0,0.1) 47%, transparent 68%)",
              maskImage:
                "linear-gradient(to bottom, transparent 32%, rgba(0,0,0,0.1) 47%, transparent 68%)",
              textShadow: "0 0 32px rgba(0,194,255,0.32)",
            }}
          >
            BRISK
          </span>
        </motion.div>
      </div>

      {/* Layer 3 — keep the bird crisp through the desktop center reveal. */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        src="/videos/hero-loop.mp4"
        aria-hidden="true"
        className="hero-video hero-video--sharp absolute inset-0 z-[3] h-full w-full object-cover object-[58%_28%] md:object-center"
        onTimeUpdate={(event) => {
          const { currentTime, duration } = event.currentTarget;
          setBirdPerched(
            Number.isFinite(duration) && duration > 0 && currentTime >= duration - 1.35,
          );
        }}
        style={{
          filter: "contrast(1.16) saturate(1.25)",
        }}
      />

      {/* Layer 4 — subtle left-side contrast for the white headline */}
      <div
        className="absolute inset-0 z-[4]"
        style={{
          background:
            "linear-gradient(105deg, rgba(7,22,42,0.38) 0%, rgba(7,22,42,0.24) 30%, rgba(7,22,42,0.08) 60%, rgba(7,22,42,0.02) 100%)",
        }}
      />

      {/* Layer 5 — blend the video into the dark section below */}
      <div
        className="absolute inset-x-0 bottom-0 z-[5] h-28"
        style={{
          background:
            "linear-gradient(to top, #030508 0%, rgba(3,5,8,0.82) 24%, rgba(3,5,8,0) 100%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65, duration: 0.5 }}
        className="hero-mobile-hud md:hidden"
        aria-label="Security operations overview"
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-brisk-cyan" />
            <p className="font-body text-[9px] font-semibold uppercase tracking-[0.14em] text-white/85">
              24/7 SOC Coverage
            </p>
          </div>
          <p className="mt-1 truncate font-body text-[10px] text-white/65">
            Analysts supported by AI triage
          </p>
        </div>
        <div className="hero-mobile-hud__metric shrink-0">
          <p className="font-display text-lg font-bold leading-none text-brisk-cyan">
            500+
          </p>
          <p className="mt-1 font-body text-[8px] font-semibold uppercase tracking-wide text-white/70">
            Threats blocked daily
          </p>
        </div>
      </motion.div>

      {/* Layer 6 — compact copy to the side of the centered BRISK watermark */}
      <div className="hero-copy relative z-10 mx-auto w-full max-w-[500px] px-6 pb-10 pt-6 text-left md:absolute md:left-[6%] md:top-[52%] md:mx-0 md:w-[min(420px,40vw)] md:-translate-y-1/2 md:px-0 md:pb-0 md:pt-0">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-2 font-display text-[11px] tracking-[0.2em] text-brisk-cyan"
          style={{ fontWeight: 500 }}
        >
          CYBERSECURITY + DIGITAL PRODUCTS
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="font-display text-[clamp(26px,7vw,36px)] leading-[1.05] text-white/90 uppercase drop-shadow-[0_2px_18px_rgba(0,0,0,0.3)] md:text-[clamp(19px,2.2vw,30px)]"
          style={{
            fontWeight: 700,
          }}
        >
          <span className="block"><TextAnimate>Protect.</TextAnimate></span>
          <span className="block"><TextAnimate>Automate.</TextAnimate></span>
          <span className="block"><TextAnimate>Dominate.</TextAnimate></span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="mt-3 max-w-[540px] font-body text-sm leading-[1.6] text-white/85"
        >
          BRISK delivers AI-powered cybersecurity and custom digital products
          so your business stays protected, operates smarter, and builds faster.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-5 flex flex-nowrap items-center gap-2 sm:gap-3"
        >
          <a
            href="#contact"
            className="hero-solution-button inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full py-2 pl-3 pr-1 font-body text-[11px] font-semibold text-brisk-ink shadow-[0_14px_34px_rgba(0,194,255,0.28)] sm:gap-3 sm:pl-6 sm:pr-2 sm:text-sm"
          >
            <span>Get Protected</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brisk-ink text-brisk-cyan sm:h-9 sm:w-9">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path
                  d="M3 8h9M8.5 4.5 12 8l-3.5 3.5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </a>
          <ActionLink
            href="#services"
            variant="glass"
            className="shrink-0 whitespace-nowrap"
            frontClassName="px-3 py-3 font-body text-[11px] font-semibold shadow-soft sm:px-6 sm:py-3.5 sm:text-sm"
          >
            Explore Services
          </ActionLink>
        </motion.div>
      </div>

      {/* Layer 7 — offset glass cards */}
      <div
        className="absolute z-10 hidden md:flex"
        style={{
          right: "4%",
          top: "76%",
          transform: "translateY(-50%)",
          width: "min(800px, 68vw)",
          alignItems: "flex-end",
          gap: 12,
        }}
      >
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          style={{
            ...cardBase,
            flex: "1.2 1 0",
            background: "rgba(11,27,51,0.38)",
            border: "1px solid rgba(255,255,255,0.3)",
          }}
        >
          <div className="mb-1 flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            <span className="font-body text-[10px] font-semibold uppercase tracking-[0.14em] text-white/75">
              LIVE
            </span>
          </div>
          <p className="font-display text-3xl text-brisk-cyan" style={{ fontWeight: 700 }}>
            500+
          </p>
          <p className="mt-1 font-body text-xs text-white/70">
            Threats Blocked Daily
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          style={{
            ...cardBase,
            flex: "0.9 1 0",
            alignSelf: "flex-start",
            marginTop: 16,
            padding: "18px 18px 20px",
            background:
              "linear-gradient(145deg, rgba(255,255,255,0.82), rgba(232,246,255,0.58))",
            border: "1px solid rgba(255,255,255,0.86)",
            boxShadow:
              "0 24px 60px rgba(11,27,51,0.18), inset 0 1px 0 rgba(255,255,255,0.85)",
          }}
        >
          <span
            className="absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full border border-white/70 bg-white/45 text-brisk-ink/65"
            aria-hidden="true"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path
                d="M3 9 9 3M4 3h5v5"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div
            className="relative mb-3 flex h-10 w-10 items-center justify-center rounded-full shadow-[0_8px_20px_rgba(47,107,255,0.28)]"
            style={{
              background:
                "radial-gradient(circle at 34% 28%, #d7fbff 0%, #75d7ff 24%, #368cff 55%, #3c55c5 100%)",
            }}
            aria-hidden="true"
          >
            <span className="h-5 w-7 rotate-[-35deg] rounded-[50%] border border-white/75" />
          </div>
          <span className="mb-2 inline-flex rounded-full border border-white/60 bg-white/65 px-2.5 py-0.5 font-body text-[10px] font-semibold uppercase tracking-wide text-brisk-ink">
            24/7 SOC Coverage
          </span>
          <p className="font-display text-[15px] text-brisk-ink" style={{ fontWeight: 600 }}>
            Always-On Security Operations
          </p>
          <p className="mt-1 font-body text-xs text-brisk-steel">
            Analysts supported by AI triage
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          style={{
            ...cardBase,
            flex: "1.2 1 0",
            background: "rgba(11,27,51,0.34)",
            border: "1px solid rgba(255,255,255,0.28)",
          }}
        >
          <p
            className="font-display leading-none text-brisk-cyan"
            style={{ fontSize: 40, fontWeight: 700 }}
          >
            99.9%
          </p>
          <p className="mt-2 font-body text-xs leading-snug text-white/75">
            Uptime guaranteed for the systems your business depends on.
          </p>
        </motion.div>
      </div>

      {/* Layer 8 — avatar cluster */}
      <div className="absolute right-[5%] top-[68%] z-10 hidden items-center gap-3 md:flex">
        <div className="flex -space-x-2">
          {["#2F6BFF", "#00C2FF", "#FFFFFF", "#0B1B33"].map((color, i) => (
            <div
              key={i}
              className="h-8 w-8 rounded-full border-2 border-white"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
        <p className="font-body text-xs font-medium text-brisk-steel">
          Businesses Protected <span className="font-semibold text-brisk-blue">10+</span>
        </p>
      </div>
    </div>
  );
}
