"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import ActionLink from "./ActionLink";
import SocialLinks from "@/components/SocialLinks";
import TextAnimate from "@/components/ui/TextAnimate";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div className="bg-brisk-sky py-[120px]">
      <div
        ref={ref}
        className="mx-auto flex max-w-[720px] flex-col items-center px-6 text-center md:px-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-brisk-cyan" />
            <span className="font-body text-xs font-medium tracking-[0.15em] text-brisk-cyan">
              Contact
            </span>
            <span className="h-px w-8 bg-brisk-cyan" />
          </div>

          <h2 className="font-display text-3xl text-brisk-ink uppercase md:text-4xl" style={{ fontWeight: 700 }}>
            <TextAnimate>Ready to protect and build your business?</TextAnimate>
          </h2>
          <p className="mx-auto mt-4 max-w-md font-body text-sm leading-relaxed text-brisk-steel">
            Whether you need a security partner, a software team, or both,
            BRISK is built for that conversation.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <ActionLink
              href="/book-assessment"
              variant="cyan"
              frontClassName="px-7 py-3 font-body text-sm font-semibold shadow-soft"
            >
              Book a Free Security Assessment
            </ActionLink>
            <ActionLink
              href="https://wa.me/923175988177"
              target="_blank"
              rel="noopener noreferrer"
              variant="glass"
              frontClassName="px-7 py-3 font-body text-sm font-semibold shadow-soft"
            >
              WhatsApp Us Now
            </ActionLink>
          </div>

          <div className="mt-12 space-y-3 font-body text-sm text-brisk-steel">
            <p>
              <a
                href="mailto:brisk.protect@gmail.com"
                className="transition-colors hover:text-brisk-cyan"
              >
                brisk.protect@gmail.com
              </a>
            </p>
            <p>
              <a href="tel:+923175988177" className="transition-colors hover:text-brisk-cyan">
                03175988177
              </a>
              <span aria-hidden="true"> · </span>
              Karachi, Pakistan
            </p>
          </div>
          <SocialLinks className="mt-6 flex justify-center" variant="light" />
        </motion.div>
      </div>
    </div>
  );
}
