"use client";

import { useEffect, useState } from "react";

const consentKey = "brisk-privacy-notice-dismissed";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(window.localStorage.getItem(consentKey) !== "true");
  }, []);

  function dismiss() {
    window.localStorage.setItem(consentKey, "true");
    setIsVisible(false);
  }

  if (!isVisible) return null;

  return (
    <aside
      aria-label="Privacy notice"
      className="fixed inset-x-4 bottom-4 z-[60] mx-auto flex max-w-3xl flex-col gap-4 rounded-2xl border border-white/15 bg-[#111820]/95 p-5 text-white shadow-2xl backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between"
    >
      <p className="font-body text-sm leading-relaxed text-white/80">
        This site doesn&apos;t use advertising or analytics cookies. It stores
        your choice to dismiss this notice in your browser.
      </p>
      <button
        type="button"
        onClick={dismiss}
        className="shrink-0 rounded-full bg-white px-5 py-2.5 font-body text-sm font-semibold text-[#111820] transition-colors hover:bg-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brisk-cyan"
      >
        Got it
      </button>
    </aside>
  );
}
