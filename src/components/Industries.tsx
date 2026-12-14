"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import TextAnimate from "@/components/ui/TextAnimate";

const industries = [
  "Finance & Banking",
  "Healthcare",
  "Technology & SaaS",
  "Government & Public Sector",
  "Retail & E-Commerce",
  "Logistics & Supply Chain",
  "Manufacturing",
  "Legal & Professional Services",
];

export default function Industries() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div className="bg-brisk-sky py-[120px]">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-brisk-cyan" />
            <span className="font-body text-xs font-medium tracking-[0.15em] text-brisk-cyan">
                Industries We Serve
            </span>
          </div>
          <h2 className="font-display text-3xl text-brisk-ink uppercase md:text-4xl" style={{ fontWeight: 700 }}>
            <TextAnimate>Built for regulated, high-stakes environments.</TextAnimate>
          </h2>
          <p className="mt-4 max-w-lg font-body text-sm leading-relaxed text-brisk-steel">
            BRISK adapts its security controls and digital products to your
            sector&apos;s risk profile, regulatory requirements, and operational
            realities. The threats and compliance requirements are different,
            so is our approach.
          </p>
        </motion.div>

        <div className="mt-12 flex flex-wrap gap-4">
          {industries.map((name, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.06 }}
              className="rounded-full border border-white/80 bg-white/55 px-7 py-3 font-body text-sm font-medium text-brisk-ink shadow-soft backdrop-blur-md transition-colors duration-200 hover:border-brisk-cyan hover:text-brisk-cyan"
            >
              {name}
            </motion.div>
          ))}
        </div>
        <Link
          href="/industries"
          className="mt-7 inline-flex font-body text-sm font-semibold text-brisk-blue transition-colors hover:text-brisk-cyan"
        >
          Explore Industries <span aria-hidden="true" className="ml-2">-&gt;</span>
        </Link>
      </div>
    </div>
  );
}
