import { threatResponseSteps } from "@/data/siteContent";
import TextAnimate from "@/components/ui/TextAnimate";

export default function HowItWorks() {
  return (
    <section className="bg-brisk-sky px-6 py-16 md:px-10 md:py-20">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-10 max-w-2xl">
          <p className="font-body text-xs font-semibold tracking-[0.18em] text-brisk-cyan">
            HOW IT WORKS
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase text-brisk-ink md:text-4xl">
            <TextAnimate>From signal to action.</TextAnimate>
          </h2>
        </div>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {threatResponseSteps.map((step, index) => (
            <li
              key={step.title}
              className="brisk-card-surface brisk-hover-card rounded-2xl p-5"
            >
              <span className="font-display text-sm font-bold text-brisk-cyan">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold uppercase text-white">
                {step.title}
              </h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-white/70">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}