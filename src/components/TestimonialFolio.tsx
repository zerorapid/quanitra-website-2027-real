import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "../data/testimonialsData";
import { ResilientImg, SplitCtaLink } from "./Primitives";
import { navigateTabs } from "./tabs";

const arrowStyle = "grid size-11 shrink-0 place-items-center rounded-full border border-[#a8bdd8] text-[#102341] transition-colors hover:border-[#1258b6] hover:bg-[#1258b6] hover:text-white";

export function TestimonialFolio() {
  const [activeIndex, setActiveIndex] = useState(0);
  const story = TESTIMONIALS[activeIndex];
  const person = story.quote ? story.person : undefined;
  const portrait = person?.portrait;
  const move = (direction: number) => {
    setActiveIndex((index) => (index + direction + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="border-t border-white/15 bg-[#0b111e] py-16 text-white md:py-24">
      <div className="home-scroll-reveal mx-auto max-w-[1280px] px-5 md:px-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5 sm:mb-10">
          <h2 id="testimonials-heading" className="font-display text-4xl font-semibold sm:text-5xl">What clients say</h2>
          <SplitCtaLink to="/case-studies" label="Explore case studies" variant="dark" size="sm" />
        </div>

        <div id="testimonial-panel" role="tabpanel" aria-labelledby={`testimonial-tab-${story.id}`}
          className="grid gap-3 sm:gap-5 md:grid-cols-[0.83fr_1.17fr]">
          <div className="relative isolate min-h-56 overflow-hidden rounded-sm border border-[#78b8ff]/35 bg-[#153f7a] md:min-h-[400px]">
            <ResilientImg
              src={portrait ?? story.illustration}
              alt={portrait ? person.name : ""}
              className={portrait
                ? "absolute inset-0 h-full w-full object-cover object-top"
                : "absolute inset-0 mx-auto h-full w-full max-w-[440px] object-contain p-6 sm:p-9 md:p-12"}
            />
          </div>

          <div className="flex min-w-0 flex-col gap-6 rounded-sm bg-[#eaf2ff] p-5 text-[#102341] sm:p-8 lg:p-10">
            <div className="flex items-center justify-between">
              <Quote className="size-9 text-[#1258b6] sm:size-12" aria-hidden="true" />
              <span className="font-mono-qt text-sm tabular-nums text-[#3e5674]">{activeIndex + 1} / {TESTIMONIALS.length}</span>
            </div>

            <div className="flex flex-1 items-center py-2 sm:py-4" aria-live="polite">
              {person ? (
                <figure className="space-y-5">
                  <blockquote className="font-display text-[clamp(1.4rem,3vw,2.5rem)] font-medium leading-tight">{story.quote}</blockquote>
                  <figcaption className="text-sm leading-relaxed text-[#3e5674]">
                    <span className="block font-semibold text-[#102341]">{person.name}</span>
                    {person.role} · {person.company}
                  </figcaption>
                </figure>
              ) : (
                <div className="space-y-2">
                  <p className="font-display text-2xl font-semibold leading-tight sm:text-4xl">{story.practice}</p>
                  <p className="text-sm text-[#3e5674]">Client quote pending approval.</p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-4 border-t border-[#a8bdd8] pt-4">
              {story.caseStudyPath && person && (
                <div className="mr-auto">
                  <SplitCtaLink to={story.caseStudyPath} label="Read the case study" size="sm" />
                </div>
              )}
              <div className="flex gap-2">
                <button type="button" aria-label="Previous testimonial" className={arrowStyle} onClick={() => move(-1)}>
                  <ArrowLeft className="size-5" aria-hidden="true" />
                </button>
                <button type="button" aria-label="Next testimonial" className={arrowStyle} onClick={() => move(1)}>
                  <ArrowRight className="size-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div role="tablist" aria-label="Testimonial topics" onKeyDown={navigateTabs} className="mt-5 grid grid-cols-3 gap-2 sm:gap-5">
          {TESTIMONIALS.map((item, index) => {
            const selected = index === activeIndex;
            const author = item.quote ? item.person : undefined;
            return (
              <button
                key={item.id}
                id={`testimonial-tab-${item.id}`}
                type="button"
                role="tab"
                aria-controls="testimonial-panel"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                className={`flex min-h-16 min-w-0 flex-col items-start gap-2 border-b-2 px-1 py-3 text-left text-xs transition-colors hover:text-white sm:flex-row sm:items-center sm:gap-3 sm:px-2 sm:text-sm ${selected
                  ? "border-[#7dd3fc] text-white"
                  : "border-white/20 text-slate-300 hover:border-white/50"}`}
              >
                <ResilientImg
                  src={author?.portrait ?? item.illustration}
                  alt=""
                  className={`size-9 shrink-0 rounded-full bg-[#153f7a] sm:size-12 ${author?.portrait ? "object-cover" : "object-contain p-1"}`}
                />
                <span className="min-w-0 [overflow-wrap:anywhere]">
                  <span className="block font-semibold">{author?.name ?? item.practice}</span>
                  {author && <span className="block text-slate-300">{author.company}</span>}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
