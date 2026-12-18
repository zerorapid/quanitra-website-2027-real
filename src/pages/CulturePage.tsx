import { useState } from "react";
import { Accessibility, BookOpen, ChevronLeft, ChevronRight, FileText, Handshake, HeartHandshake, Layers, X } from "lucide-react";
import { Modal } from "../components/modal";
import { ResilientImg, SectionTag, SplitCtaLink } from "../components/Primitives";
import { CULTURE_PHOTOS } from "../data/cultureData";

const practices = [
  { icon: FileText, title: "Make decisions visible", description: "Write down the problem, the architecture, and the trade-offs so teams can work from the same plan." },
  { icon: Handshake, title: "Work across disciplines", description: "Bring engineering, business, and operations into the conversation early, when there’s still room to make better decisions." },
  { icon: Layers, title: "Care about the handover", description: "Think about the people who will operate the system, from the first design review through launch and support." },
];

const communityPriorities = [
  { icon: BookOpen, title: "Share practical skills", description: "Make room for mentoring and help early-career technologists learn from real project work." },
  { icon: Accessibility, title: "Build for more people", description: "Consider accessibility and ease of use from the first design decisions." },
  { icon: HeartHandshake, title: "Listen to local needs", description: "Look for opportunities to support community groups where technology skills can make a practical difference." },
];

export function CulturePage() {
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);
  const current = photoIndex === null ? null : CULTURE_PHOTOS[photoIndex];
  const movePhoto = (direction: number) => {
    setPhotoIndex((index) => index === null ? null : (index + direction + CULTURE_PHOTOS.length) % CULTURE_PHOTOS.length);
  };

  return (
    <div className="bg-[#060911] text-[#f8fafc] pt-[72px]">
      <section className="border-b border-white/15 py-16 md:py-24">
        <div className="mx-auto max-w-[1200px] space-y-5 px-5 md:px-10">
          <SectionTag label="Our culture" variant="light" />
          <h1 className="font-display text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl">
            The people behind the work
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Our Hyderabad team brings engineering and business together to build and support enterprise technology.
          </p>
        </div>
      </section>

      <section aria-labelledby="culture-photos" className="py-14 md:py-20">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <h2 id="culture-photos" className="font-display text-3xl font-semibold sm:text-4xl">Faces and places</h2>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:auto-rows-[clamp(44px,5vw,72px)] lg:grid-cols-12 lg:gap-6">
            {CULTURE_PHOTOS.map((photo, index) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setPhotoIndex(index)}
                aria-label={`View photo: ${photo.alt}`}
                className={`group relative cursor-zoom-in overflow-hidden bg-[#101829] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300 lg:aspect-auto ${photo.layout}`}
              >
                <ResilientImg
                  src={photo.src}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="culture-practices" className="border-t border-white/15 bg-[#0b111e] py-14 md:py-20">
        <div className="mx-auto max-w-[1200px] px-5 md:px-10">
          <h2 id="culture-practices" className="font-display text-3xl font-semibold sm:text-4xl">What we value in the work</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {practices.map(({ icon: Icon, title, description }) => (
              <div key={title} className="space-y-3 border border-white/15 bg-[#101829] p-6">
                <Icon className="size-6 text-[#7dd3fc]" aria-hidden="true" />
                <h3 className="font-display text-xl font-semibold">{title}</h3>
                <p className="leading-relaxed text-slate-300">{description}</p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <SplitCtaLink to="/career" label="Explore careers" size="sm" />
          </div>
        </div>
      </section>

      <section aria-labelledby="culture-community" className="border-t border-white/15 py-14 md:py-20">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-5 md:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          <div className="space-y-4 border-l-2 border-[#7dd3fc] bg-[#101829] p-6 sm:p-8">
            <h2 id="culture-community" className="font-display text-3xl font-semibold sm:text-4xl">How we care about society</h2>
            <p className="leading-relaxed text-slate-300">
              Technology can help people learn, participate, and access services. These are the ways we want to contribute beyond client work.
            </p>
          </div>
          <ul className="divide-y divide-white/15 border-y border-white/15">
            {communityPriorities.map(({ icon: Icon, title, description }) => (
              <li key={title} className="flex items-start gap-4 py-5">
                <Icon className="mt-1 size-6 shrink-0 text-[#7dd3fc]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-lg font-semibold">{title}</h3>
                  <p className="mt-1 leading-relaxed text-slate-300">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {current && (
        <Modal
          label="Faces and places photo viewer"
          onClose={() => setPhotoIndex(null)}
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            movePhoto(event.key === "ArrowLeft" ? -1 : 1);
          }}
        >
          <div className="relative flex w-full max-w-4xl flex-col border border-white/20 bg-[#060911]">
            <p aria-live="polite" className="sr-only">
              Photo {(photoIndex ?? 0) + 1} of {CULTURE_PHOTOS.length}. {current.alt}.
            </p>
            <button type="button" onClick={() => setPhotoIndex(null)} aria-label="Close photo"
              className="absolute right-3 top-3 grid size-11 place-items-center border border-white/35 bg-[#060911]/85 text-white hover:bg-[#101829]">
              <X className="size-5" aria-hidden="true" />
            </button>
            <ResilientImg src={current.src} alt={current.alt} priority className="max-h-[70dvh] w-full object-contain" />
            {CULTURE_PHOTOS.length > 1 && (
              <div className="flex justify-between border-t border-white/15 bg-[#0b111e] p-2">
                <button type="button" onClick={() => movePhoto(-1)} className="grid size-11 place-items-center hover:bg-white/10" aria-label="Previous photo">
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => movePhoto(1)} className="grid size-11 place-items-center hover:bg-white/10" aria-label="Next photo">
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
}
