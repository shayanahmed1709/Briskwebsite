"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: (...args: unknown[]) => void;
    __briskPixelInitialized?: boolean;
    __briskPixelPath?: string;
  }
}

const consentKey = "brisk-analytics-consent";

export default function MetaPixel() {
  const pathname = usePathname();
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;

  useEffect(() => {
    if (!pixelId) return;

    let active = window.localStorage.getItem(consentKey) === "accepted";
    let initialized = false;

    const initialize = () => {
      if (!active || initialized) return;
      initialized = true;
      if (!window.fbq) {
        type PixelFunction = ((...args: unknown[]) => void) & {
          callMethod?: (...args: unknown[]) => void;
          queue?: unknown[][];
        };
        const fbq: PixelFunction = (...args: unknown[]) => {
          if (fbq.callMethod) {
            fbq.callMethod(...args);
          } else {
            (fbq.queue ??= []).push(args);
          }
        };
        Object.assign(fbq, {
          queue: [] as unknown[][],
          loaded: true,
          version: "2.0",
        });
        window.fbq = fbq;
        window._fbq = fbq;
        const script = document.createElement("script");
        script.async = true;
        script.src = "https://connect.facebook.net/en_US/fbevents.js";
        document.head.appendChild(script);
      }
      window.fbq("consent", "grant");
      if (!window.__briskPixelInitialized) {
        window.fbq("init", pixelId);
        window.__briskPixelInitialized = true;
      }
      window.fbq("track", "PageView");
      window.__briskPixelPath = window.location.pathname;
    };

    const onConsentChange = (event: Event) => {
      const customEvent = event as CustomEvent<{ accepted: boolean }>;
      active = customEvent.detail?.accepted === true;
      if (!active) {
        window.fbq?.("consent", "revoke");
        initialized = false;
        return;
      }
      initialize();
    };

    const onTrackedEvent = (event: Event) => {
      const customEvent = event as CustomEvent<{ event: string; eventId?: string }>;
      if (active && initialized && customEvent.detail?.event) {
        window.fbq?.(
          "track",
          customEvent.detail.event,
          {},
          customEvent.detail.eventId ? { eventID: customEvent.detail.eventId } : undefined,
        );
      }
    };

    window.addEventListener("brisk:analytics-consent", onConsentChange);
    window.addEventListener("brisk:meta-event", onTrackedEvent);
    initialize();
    return () => {
      window.removeEventListener("brisk:analytics-consent", onConsentChange);
      window.removeEventListener("brisk:meta-event", onTrackedEvent);
    };
  }, [pixelId]);

  useEffect(() => {
    if (
      pixelId &&
      window.localStorage.getItem(consentKey) === "accepted" &&
      window.fbq &&
      window.__briskPixelPath !== pathname
    ) {
      window.fbq("track", "PageView");
      window.__briskPixelPath = pathname;
    }
  }, [pathname, pixelId]);

  return null;
}
