"use client";

import { useEffect, useState } from "react";

const consentKey = "brisk-analytics-consent";

export default function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(window.localStorage.getItem(consentKey) === null);
    const openPreferences = () => setIsVisible(true);
    window.addEventListener("brisk:open-consent", openPreferences);
    return () => window.removeEventListener("brisk:open-consent", openPreferences);
  }, []);

  function choose(accepted: boolean) {
    window.localStorage.setItem(consentKey, accepted ? "accepted" : "rejected");
    window.dispatchEvent(
      new CustomEvent("brisk:analytics-consent", { detail: { accepted } }),
    );
    setIsVisible(false);
  }

  if (!isVisible) return null;

  return (
    <aside
      aria-label="Privacy notice"
      className="fixed inset-x-4 bottom-4 z-[60] mx-auto flex max-w-3xl flex-col gap-4 rounded-2xl border border-white/15 bg-[#111820]/95 p-5 text-white shadow-2xl backdrop-blur-xl"
    >
      <p className="font-body text-sm leading-relaxed text-white/80">
        BRISK uses necessary storage for secure sign-in. Optional analytics and Meta advertising events run only if you allow them. Read our <a className="underline underline-offset-2" href="/privacy-policy">Privacy Policy</a>.
      </p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => choose(false)} className="rounded-full border border-white/30 px-4 py-2.5 font-body text-sm font-semibold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brisk-cyan">
          Reject optional
        </button>
        <button type="button" onClick={() => choose(true)} className="rounded-full bg-brisk-cyan px-4 py-2.5 font-body text-sm font-semibold text-[#111820] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brisk-cyan">
          Allow analytics
        </button>
      </div>
    </aside>
  );
}
