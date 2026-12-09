"use client";

import { motion } from "framer-motion";
import { LuBot, LuCode, LuMonitor, LuShield, LuZap } from "react-icons/lu";
import type { IconType } from "react-icons";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const productCards: {
  id: string;
  tag: string;
  title: string;
  description: string;
  points: string[];
  tone: "white" | "cyan";
  Icon: IconType;
}[] = [
  {
    id: "01",
    tag: "WEB & MOBILE",
    title: "Application Development",
    description:
      "Purpose-built web and mobile apps designed around your users, workflows, and growth plans.",
    points: ["Web platforms", "Mobile apps", "Customer portals"],
    tone: "white",
    Icon: LuCode,
  },
  {
    id: "02",
    tag: "CUSTOM SOFTWARE",
    title: "Custom Software & ERP",
    description:
      "Reliable software and integrations that streamline complex processes and fit your existing systems.",
    points: ["Business systems", "ERP platforms", "API integrations"],
    tone: "cyan",
    Icon: LuShield,
  },
  {
    id: "03",
    tag: "POINT OF SALE",
    title: "POS Systems",
    description:
      "Offline-capable POS platforms with inventory, payments, and real-time reporting tailored to your operation.",
    points: ["Multi-branch", "Inventory tools", "Live reporting"],
    tone: "white",
    Icon: LuMonitor,
  },
  {
    id: "04",
    tag: "AI & AUTOMATION",
    title: "AI Agents & Automation",
    description:
      "Conversational agents and workflow automation that take repetitive work off your team's plate.",
    points: ["AI assistants", "Workflow automation", "Smart integrations"],
    tone: "cyan",
    Icon: LuBot,
  },
];

function Skeleton() {
  return (
    <div className="relative flex h-16 items-center gap-2 overflow-hidden">
      {[LuShield, LuCode, LuMonitor, LuBot, LuZap].map((ServiceIcon, index) => (
        <motion.span
          key={index}
          animate={{ y: [0, -4, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 2, delay: index * 0.12, repeat: Infinity, ease: "easeInOut" }}
          className="home-product-card__skeleton-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brisk-cyan/20 bg-brisk-cyan/10 text-brisk-cyan"
        >
          <ServiceIcon size={15} aria-hidden="true" />
        </motion.span>
      ))}
      <motion.span
        animate={{ y: [-12, 12] }}
        transition={{ duration: 1.8, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
        className="absolute left-1/2 top-0 h-full w-px bg-gradient-to-b from-transparent via-brisk-cyan to-transparent"
        aria-hidden="true"
      />
    </div>
  );
}

export function BriskCard({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -10, scale: 1.015 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      className={cn(
        "brisk-card-surface brisk-hover-card group relative min-h-[250px] p-6 text-left md:p-8",
        className,
      )}
    >
      {children}
    </motion.article>
  );
}

export const BriskCardTitle = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <h3 className={cn("font-display text-xl font-bold leading-tight text-white md:text-2xl", className)}>
    {children}
  </h3>
);

export const BriskCardDescription = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <p className={cn("mt-3 max-w-sm font-body text-xs leading-relaxed text-current/70 md:text-sm", className)}>
    {children}
  </p>
);

export const BriskCardTag = ({ children }: { children: ReactNode }) => (
  <span className="font-body text-[9px] font-semibold tracking-[0.18em] text-brisk-cyan">
    {children}
  </span>
);

export default function BriskAnimatedCard() {
  return (
    <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-5 px-6 sm:grid-cols-2 md:gap-7 md:px-10">
      {productCards.map((card) => {
        const Icon = card.Icon;
        return (
          <BriskCard
            key={card.id}
            className={`home-product-card--${card.tone}`}
          >
            <div className="grid h-full grid-cols-[28px_1fr] gap-5">
              <span className="flex items-center justify-center border-r border-current/15 pr-3 font-display text-[9px] font-bold tracking-[0.2em] text-brisk-cyan [writing-mode:vertical-rl]">
                BRISK
              </span>
              <div className="flex flex-col">
                <div className="flex items-start justify-between gap-3">
                  <BriskCardTag>{card.tag}</BriskCardTag>
                  <Icon className="home-product-card__main-icon text-brisk-cyan" size={20} aria-hidden="true" />
                </div>
                <BriskCardTitle className="mt-3">{card.title}</BriskCardTitle>
                <BriskCardDescription>{card.description}</BriskCardDescription>
                <Skeleton />
                <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-1 border-t border-current/15 pt-3 font-body text-[9px] font-medium uppercase tracking-wide text-current/65">
                  {card.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </div>
            </div>
          </BriskCard>
        );
      })}
    </div>
  );
}
