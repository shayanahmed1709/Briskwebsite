"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { FlipFadeText } from "@/components/ui/FlipFadeText";
import { whyBrisk } from "@/data/siteContent";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <div className="bg-[#030508] py-16 md:py-[120px]">
      <div
        ref={ref}
        className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-16 px-6 md:grid-cols-2 md:px-10"
      >
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-brisk-cyan" />
            <span className="font-body text-xs font-medium tracking-[0.15em] text-brisk-cyan">
              Why BRISK
            </span>
          </div>

          <h2
            className="font-display text-3xl leading-tight text-white uppercase md:text-4xl"
            style={{ fontWeight: 700 }}
          >
            <FlipFadeText
              words={["Built different. Because the threats are different."]}
              className="flex-wrap"
            />
          </h2>

          <p className="mt-5 max-w-md font-body text-sm leading-relaxed text-white/70">
            Most companies choose between security and growth. BRISK removes
            that tradeoff. Our Cybersecurity Division protects your operations
            around the clock, while our Digital Products Division builds the
            software, apps, and systems your business needs to move forward.
          </p>

          <div className="mt-8 grid gap-3">
            {whyBrisk.map((reason) => (
              <div
                key={reason.title}
                className="brisk-card-surface brisk-hover-card rounded-2xl px-5 py-3"
              >
                <h3 className="font-display text-sm font-semibold text-brisk-cyan">
                  {reason.title}
                </h3>
                <p className="mt-1 font-body text-xs leading-relaxed text-white/65">
                  {reason.body}
                </p>
              </div>
            ))}
          </div>
          <Link
            href="/about"
            className="mt-6 inline-flex font-body text-sm font-semibold text-brisk-cyan transition-colors hover:text-white"
          >
            Read Our Story <span aria-hidden="true" className="ml-2">-&gt;</span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          className="relative flex min-h-[360px] items-center justify-center overflow-hidden rounded-[28px] border border-white/15 p-4 shadow-[0_24px_70px_rgba(0,0,0,0.38)] sm:p-10"
          style={{
            background: "linear-gradient(145deg, rgba(14,24,39,0.96), rgba(5,9,16,0.98))",
          }}
        >
          <div className="absolute inset-x-7 top-6 flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <p className="font-display text-xs font-semibold tracking-[0.16em] text-white">
                THREAT RADAR
              </p>
              <p className="mt-1 font-body text-[10px] tracking-wide text-white/40">
                NETWORK TELEMETRY
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 font-body text-[10px] font-medium tracking-wide text-emerald-200">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" />
              LIVE
            </span>
          </div>

          <div className="relative flex h-56 w-56 items-center justify-center">
            <span className="absolute inset-0 rounded-full border border-white/10" />
            <span className="absolute inset-5 rounded-full border border-white/10" />
            <span className="absolute inset-10 rounded-full border border-white/10" />
            <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/10" />
            <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-white/10" />
            <span
              className="absolute inset-0 animate-[spin_8s_linear_infinite] rounded-full opacity-80"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0deg, rgba(0,194,255,0.3) 38deg, transparent 78deg)",
              }}
            />
            <span className="absolute left-[66%] top-[28%] h-2.5 w-2.5 rounded-full bg-brisk-cyan shadow-[0_0_14px_rgba(0,194,255,0.8)]" />
            <span className="absolute left-[34%] top-[63%] h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_12px_rgba(47,107,255,0.85)]" />
            <span className="absolute left-[59%] top-[70%] h-1.5 w-1.5 rounded-full bg-brisk-cyan/80 shadow-[0_0_10px_rgba(0,194,255,0.7)]" />
            <span className="relative z-10 h-3 w-3 rounded-full border-2 border-white bg-brisk-cyan shadow-[0_0_20px_rgba(0,194,255,0.8)]" />
          </div>

          <div className="absolute inset-x-7 bottom-6 flex items-center justify-between border-t border-white/10 pt-4">
            <span className="font-body text-[10px] tracking-wide text-white/45">
              3 ACTIVE SIGNALS
            </span>
            <span className="font-body text-[10px] text-brisk-cyan">
              SCANNING
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
