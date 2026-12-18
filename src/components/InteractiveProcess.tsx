import { PROCESS_STEPS } from "../data/siteData";
import { SectionTag } from "./Primitives";

export function InteractiveProcess() {
  return (
    <section aria-labelledby="process-heading" className="border-t border-white/15 py-16 md:py-24">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-8">
        <div className="home-scroll-reveal space-y-4">
          <SectionTag label="OUR PROCESS" variant="light" />
          <h2 id="process-heading" className="font-display text-3xl sm:text-5xl font-semibold">
            How we work
          </h2>
        </div>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <li key={step.step} className="home-scroll-reveal border border-white/15 bg-[#101829] p-6 space-y-3">
              <p className="font-mono-qt text-sm text-[#7dd3fc]">Step {step.step}</p>
              <h3 className="font-display text-xl font-semibold">{step.title}</h3>
              <p className="text-slate-300">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
