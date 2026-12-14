import { caseStudies } from "@/data/siteContent";
import Link from "next/link";
import TextAnimate from "@/components/ui/TextAnimate";

export default function CaseStudies() {
  return (
    <div className="bg-brisk-sky py-20 md:py-28">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="mb-12 max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-brisk-cyan" />
            <span className="font-body text-xs font-medium tracking-[0.15em] text-brisk-cyan">
              Case Studies
            </span>
          </div>
          <h2 className="font-display text-3xl font-bold uppercase text-brisk-ink md:text-4xl">
            <TextAnimate>Outcomes that speak in metrics.</TextAnimate>
          </h2>
          <p className="mt-4 font-body text-sm leading-relaxed text-brisk-steel">
            Real problems, real clients, and measurable results from BRISK&apos;s
            cybersecurity and digital product work.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {caseStudies.map((study, index) => {
            const isCyan = index === 1;

            return (
              <article
                key={study.title}
                className={`brisk-card-surface brisk-hover-card home-metric-card flex min-h-[330px] flex-col rounded-[24px] p-7 text-white ${
                  isCyan ? "home-metric-card--cyan" : ""
                }`}
              >
                <p className="home-metric-card__accent font-body text-[10px] font-semibold uppercase tracking-[0.16em] text-brisk-cyan">
                  {study.tag}
                </p>
                <h3 className="home-metric-card__title mt-3 font-display text-xl font-bold uppercase leading-tight">
                  {study.title}
                </h3>
                <p className="home-metric-card__muted mt-2 font-body text-xs text-white/55">
                  {study.client}
                </p>
                <p className="home-metric-card__body mt-5 font-body text-sm leading-relaxed text-white/75">
                  {study.challenge}
                </p>
                <div className="home-metric-card__footer mt-auto border-t border-white/15 pt-5">
                  <p className="home-metric-card__accent font-display text-3xl font-bold text-brisk-cyan">
                    {study.metric}
                  </p>
                  <p className="home-metric-card__muted mt-1 font-body text-xs text-white/60">
                    {study.metricLabel}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <Link
          href="/case-studies"
          className="mt-8 inline-flex font-body text-sm font-semibold text-brisk-blue transition-colors hover:text-brisk-cyan"
        >
          Read the Full Case Studies <span aria-hidden="true" className="ml-2">-&gt;</span>
        </Link>
      </div>
    </div>
  );
}
