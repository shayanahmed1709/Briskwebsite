"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export default function InViewReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    setReady(true);

    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      className={`brisk-scroll-reveal${ready ? " brisk-scroll-reveal--ready" : ""}${visible ? " brisk-scroll-reveal--visible" : ""}`}
    >
      {children}
    </span>
  );
}
