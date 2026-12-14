"use client";

import BriskAnimatedCard from "@/components/BriskAnimatedCard";
import CybersecurityStack from "@/components/CybersecurityStack";
import Link from "next/link";
import TextAnimate from "@/components/ui/TextAnimate";

export default function Services() {
  return (
    <div>
      <section className="bg-brisk-sky pt-24 md:pt-28">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-brisk-cyan" />
              <span className="font-body text-xs font-medium tracking-[0.15em] text-brisk-cyan">
                What We Do
              </span>
            </div>
            <h2 className="font-display text-3xl font-bold uppercase text-brisk-ink md:text-4xl">
              <TextAnimate>One firm. Two divisions. Zero compromise.</TextAnimate>
            </h2>
            <p className="mt-4 font-body text-sm leading-relaxed text-brisk-steel">
              BRISK brings cybersecurity and digital products together: we
              protect your operations, then build secure technology to help
              your business move forward.
            </p>
            <p className="mt-6 font-body text-xs font-semibold uppercase tracking-[0.16em] text-brisk-blue">
              Cybersecurity Division
            </p>
          </div>
        </div>
        <CybersecurityStack />
        <div className="mx-auto flex max-w-[1200px] flex-wrap gap-x-5 gap-y-2 px-6 pb-4 md:px-10 md:pb-20">
          <Link href="/services" className="font-body text-sm font-semibold text-brisk-blue hover:text-brisk-cyan">
            View All Cybersecurity Services <span aria-hidden="true">-&gt;</span>
          </Link>
          <Link href="/digital-products" className="font-body text-sm font-semibold text-brisk-blue hover:text-brisk-cyan">
            Explore Digital Products <span aria-hidden="true">-&gt;</span>
          </Link>
        </div>
      </section>

      <section
        aria-labelledby="development-heading"
        className="bg-[#050810] px-0 pb-16 pt-4 md:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-6 text-center md:px-10">
          <p className="mb-3 font-body text-xs font-semibold tracking-[0.18em] text-brisk-cyan">
            DIGITAL PRODUCTS DIVISION
          </p>
          <h2
            id="development-heading"
            className="font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-white sm:text-5xl md:text-6xl"
          >
            <TextAnimate>What are we building for you?</TextAnimate>
          </h2>
          <p className="mx-auto mt-4 max-w-lg font-body text-sm leading-relaxed text-white/65">
            From apps and custom software to point-of-sale systems and AI
            automation, BRISK builds secure products made to scale.
          </p>
        </div>
        <div className="mt-12">
          <BriskAnimatedCard />
        </div>
      </section>
    </div>
  );
}
