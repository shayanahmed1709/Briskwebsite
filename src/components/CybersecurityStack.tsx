"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const securityServices = [
  {
    title: "SOC as a Service",
    body: "24/7 monitoring across your network, endpoints, and cloud. Analysts investigate alerts, contain incidents, and keep your team informed.",
    detail: "24/7 coverage · AI-assisted triage · Incident response",
  },
  {
    title: "Penetration Testing",
    body: "Ethical hackers test your web apps, networks, APIs, and mobile apps, then provide a clear, prioritized plan to fix what they find.",
    detail: "Web apps · Networks · APIs · Mobile",
  },
  {
    title: "Vulnerability Assessment",
    body: "Continuous scanning finds vulnerabilities as they appear. We prioritize real-world risk and give your team an actionable remediation roadmap.",
    detail: "Continuous scanning · Risk ranking · Remediation",
  },
  {
    title: "Threat Intelligence",
    body: "Monitor threat actors, malware, dark-web activity, and global indicators to get actionable warning before attacks reach your perimeter.",
    detail: "Dark web · Threat actors · IOC monitoring",
  },
  {
    title: "Incident Response & Forensics",
    body: "Contain active threats, investigate root causes, recover systems, and preserve the evidence your business needs after an incident.",
    detail: "Containment · Investigation · Recovery",
  },
  {
    title: "Cloud Security",
    body: "Harden AWS, Azure, and Google Cloud environments by finding misconfigurations, excessive permissions, and policy gaps.",
    detail: "AWS · Azure · Google Cloud · IAM",
  },
  {
    title: "AI Security Agents",
    body: "Autonomous agents correlate signals across your environment, classify threats, and trigger approved containment playbooks in seconds.",
    detail: "Signal correlation · Automated triage · Response playbooks",
  },
];

export default function CybersecurityStack() {
  const containerRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useGSAP(() => {
    const cards = cardRefs.current;
    const total = cards.length;
    const viewport = viewportRef.current;
    if (!viewport || !cards[0] || total < 2) return;

    gsap.set(cards[0], { y: "0%", scale: 1, rotation: 0, opacity: 1 });
    for (let i = 1; i < total; i++) {
      if (cards[i]) gsap.set(cards[i], { y: "100%", scale: 1, rotation: 0, opacity: 1 });
    }

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: viewport,
        start: "top top",
        end: () => {
          const scrollFactor = window.matchMedia("(max-width: 767px)").matches
            ? 0.35
            : 0.72;
          return `+=${window.innerHeight * (total - 1) * scrollFactor}`;
        },
        pin: true,
        scrub: 0.6,
        pinSpacing: true,
      },
    });

    for (let i = 0; i < total - 1; i++) {
      const current = cards[i];
      const next = cards[i + 1];
      if (!current || !next) continue;
      timeline.to(current, { scale: 0.9, rotation: -1.5, opacity: 0.55, duration: 1, ease: "none" }, i);
      timeline.to(next, { y: "0%", duration: 1, ease: "none" }, i);
    }
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="bg-brisk-sky">
      <div
        ref={viewportRef}
        className="flex h-[100svh] items-center justify-center overflow-hidden px-6 py-6 md:px-10 md:py-10"
      >
          <div className="relative h-[min(360px,54svh)] w-[min(760px,90vw)] md:h-[min(440px,72svh)]">
            {securityServices.map((service, index) => {
              return (
                <article
                  key={service.title}
                  ref={(element) => { cardRefs.current[index] = element; }}
                  className={`brisk-card-surface brisk-hover-card absolute inset-0 flex flex-col justify-between rounded-[24px] p-7 text-white md:p-12 ${
                    index % 2 === 0
                      ? "home-security-stack-card--dark"
                      : "home-security-stack-card--cyan"
                  }`}
                >
                <div>
                  <div className="mb-5 flex items-center justify-between gap-4 md:mb-8">
                    <span
                      className="home-security-stack-card__eyebrow font-body text-[10px] font-semibold tracking-[0.18em]"
                    >
                      CYBERSECURITY DIVISION
                    </span>
                    <span
                      className="home-security-stack-card__index font-body text-xs tracking-[0.12em]"
                    >
                      {String(index + 1).padStart(2, "0")} / {String(securityServices.length).padStart(2, "0")}
                    </span>
                  </div>
                  <h3
                    className="max-w-2xl font-display text-3xl font-bold leading-tight md:text-5xl"
                  >
                    {service.title}
                  </h3>
                  <p
                    className="home-security-stack-card__description mt-5 max-w-2xl font-body text-sm leading-relaxed md:text-base"
                  >
                    {service.body}
                  </p>
                </div>
                <div
                  className="home-security-stack-card__footer flex flex-wrap items-center justify-between gap-4 border-t pt-5"
                >
                  <p
                    className="home-security-stack-card__detail font-body text-xs font-medium md:text-sm"
                  >
                    {service.detail}
                  </p>
                  <Link
                    href="/contact"
                    className="home-security-stack-card__link font-body text-xs font-semibold text-brisk-cyan transition-colors hover:text-white"
                  >
                    Talk to BRISK <span aria-hidden="true">-&gt;</span>
                  </Link>
                </div>
                </article>
              );
            })}
          </div>
      </div>
    </section>
  );
}
