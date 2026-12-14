import { caseStudies } from "@/data/siteContent";
import TextAnimate from "@/components/ui/TextAnimate";

export default function CaseStudiesStack() {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-8 md:px-10 md:py-12">
      <div className="border-t border-brisk-ink/15">
        {caseStudies.map((study, index) => {
          const caseNumber = String(index + 1).padStart(2, "0");

          return (
            <article
              key={study.title}
              aria-labelledby={`case-study-title-${index}`}
              className="grid gap-7 border-b border-brisk-ink/15 py-10 md:grid-cols-[112px_minmax(0,1fr)] md:gap-10 md:py-16"
            >
              <aside className="flex items-center gap-4 md:block md:self-start">
                <span className="font-display text-5xl font-bold leading-none text-brisk-cyan/50 md:text-7xl">
                  {caseNumber}
                </span>
                <div className="md:mt-4">
                  <p className="font-body text-[10px] font-semibold uppercase tracking-[0.16em] text-brisk-steel">
                    Case file
                  </p>
                  <span className="mt-2 block h-px w-8 bg-brisk-cyan" />
                </div>
              </aside>

              <div className="min-w-0">
                <header className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
                  <div>
                    <p className="font-body text-xs font-semibold uppercase tracking-[0.16em] text-brisk-blue">
                      {study.tag} <span className="mx-1 text-brisk-cyan">/</span> CASE {caseNumber}
                    </p>
                    <h2
                      id={`case-study-title-${index}`}
                      className="mt-3 max-w-3xl font-display text-3xl font-bold uppercase leading-tight text-brisk-ink md:text-5xl"
                    >
                      <TextAnimate>{study.title}</TextAnimate>
                    </h2>
                    <p className="mt-3 font-body text-sm text-brisk-steel">
                      {study.client}
                    </p>
                  </div>

                  <div className="border-l-2 border-brisk-cyan/50 pl-5 md:min-w-[190px] md:pl-6">
                    <p className="font-body text-[10px] font-semibold uppercase tracking-[0.16em] text-brisk-steel">
                      Key outcome
                    </p>
                    <p className="mt-1 font-display text-3xl font-bold leading-tight text-brisk-blue md:text-4xl">
                      {study.metric}
                    </p>
                    <p className="mt-1 max-w-[220px] font-body text-xs leading-relaxed text-brisk-steel">
                      {study.metricLabel}
                    </p>
                  </div>
                </header>

                <div className="mt-8 grid gap-8 border-t border-brisk-ink/10 pt-7 md:grid-cols-2 lg:grid-cols-3 md:gap-7">
                  <section
                    className="md:col-span-2 lg:col-span-1"
                    aria-labelledby={`case-challenge-${index}`}
                  >
                    <h3
                      id={`case-challenge-${index}`}
                      className="border-l-2 border-brisk-cyan/50 pl-3 font-display text-xs font-bold uppercase tracking-wide text-brisk-ink"
                    >
                      The Challenge
                    </h3>
                    <p className="mt-4 font-body text-sm leading-relaxed text-brisk-steel">
                      {study.challenge}
                    </p>
                  </section>

                  <section aria-labelledby={`case-work-${index}`}>
                    <h3
                      id={`case-work-${index}`}
                      className="border-l-2 border-brisk-cyan/50 pl-3 font-display text-xs font-bold uppercase tracking-wide text-brisk-ink"
                    >
                      What BRISK Did
                    </h3>
                    <ul className="mt-4 space-y-3 font-body text-sm leading-relaxed text-brisk-steel">
                      {study.work.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span className="font-semibold text-brisk-blue" aria-hidden="true">
                            +
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  <section aria-labelledby={`case-results-${index}`}>
                    <h3
                      id={`case-results-${index}`}
                      className="border-l-2 border-brisk-cyan/50 pl-3 font-display text-xs font-bold uppercase tracking-wide text-brisk-ink"
                    >
                      The Result
                    </h3>
                    <ul className="mt-4 space-y-3 font-body text-sm leading-relaxed text-brisk-steel">
                      {study.results.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span className="font-semibold text-brisk-blue" aria-hidden="true">
                            +
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
