import { useState } from "react";
import { ArrowRight, Play } from "lucide-react";
import { CASE_STUDIES, type CaseStudy } from "../data/caseStudiesData";
import { AppLink } from "../context/RouterContext";
import { classifyArticleLine } from "../utils/siteLogic";
import {
  ResilientImg,
  SectionTag,
  SplitCtaLink,
  VideoModal,
  VideoPlayTrigger,
} from "../components/Primitives";

function CaseStudyBannerCard({
  item,
  onWatchVideo,
}: {
  item: CaseStudy;
  onWatchVideo?: (item: CaseStudy) => void;
}) {
  return (
    <article className="grid grid-cols-1 lg:grid-cols-12 border border-white/20 bg-[#101829] overflow-hidden">
      {/* Left Deep Enterprise Cobalt Column */}
      <div className="lg:col-span-4 bg-[#0b56b8] text-white p-6 sm:p-8 lg:p-9 flex flex-col justify-between space-y-8">
        <div className="space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold leading-tight text-white">
            {item.title}
          </h2>
          <p className="font-mono-qt text-[11px] leading-relaxed tracking-wider uppercase text-[#eff6ff]">
            {item.services.toUpperCase()}
          </p>
        </div>

        <div className="space-y-4 pt-6 border-t border-white/25">
          {item.stats.map((stat) => (
            <div key={stat.value}>
              <p className="font-display text-3xl font-bold text-white tabular-nums">
                {stat.value}
              </p>
              <p className="text-xs font-medium text-[#eff6ff]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Center Image with Brand Mark + Optional Video Trigger */}
      <div className="lg:col-span-4 relative min-h-[260px] bg-[#060911] overflow-hidden">
        <ResilientImg
          src={item.coverImage}
          alt={item.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#060911]/45 flex flex-col items-center justify-center gap-4 p-6">
          <ResilientImg
            src={item.brandBadge}
            alt={`${item.company} mark`}
            className="w-16 h-16 object-contain drop-shadow-lg pointer-events-none"
          />
          {item.youtubeId && onWatchVideo && (
            <button
              type="button"
              onClick={() => onWatchVideo(item)}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#060911]/90 hover:bg-[#0b56b8] border border-white/30 text-white font-mono-qt text-[11px] uppercase tracking-wider cursor-pointer transition-colors"
            >
              <Play className="w-3.5 h-3.5 fill-current text-[#38bdf8]" aria-hidden="true" />
              <span>Watch Case Video</span>
            </button>
          )}
        </div>
      </div>

      {/* Right Dark Testimonial & Link */}
      <div className="lg:col-span-4 bg-[#101829] text-white p-6 sm:p-8 lg:p-9 flex flex-col justify-between space-y-6">
        <blockquote className="text-[15px] leading-relaxed text-slate-100">
          {item.quote}
        </blockquote>
        <div className="space-y-5">
          <div className="flex items-center gap-3.5">
            <ResilientImg
              src={item.authorPhoto}
              alt={item.authorName}
              className="w-12 h-12 object-cover border border-white/20 shrink-0"
            />
            <div>
              <p className="font-medium text-white">{item.authorName}</p>
              <p className="text-xs text-slate-300">{item.authorRole}</p>
            </div>
          </div>
          <AppLink
            to={`/case-studies/${item.encodedSlug || item.slug}`}
            className="group inline-flex items-center gap-2 font-mono-qt text-xs tracking-wider uppercase text-[#7dd3fc] hover:text-white transition-colors"
          >
            <span>KEEP READING</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </AppLink>
        </div>
      </div>
    </article>
  );
}

export function CaseStudiesIndexPage() {
  const [activeVideo, setActiveVideo] = useState<{
    youtubeId: string;
    localVideoSrc?: string | null;
    title: string;
  } | null>(null);

  return (
    <div className="bg-[#060911] text-[#f8fafc] pt-[72px]">
      <section className="py-16 md:py-20 text-center border-b border-white/15">
        <div className="max-w-[960px] mx-auto px-5 md:px-10 space-y-5">
          <SectionTag label="CASE STUDIES" variant="light" />
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[60px] font-semibold leading-[1.05] tracking-[-0.03em]">
            Client projects and outcomes
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            Explore how organizations moved from fragmented operations to scalable software, connected platforms, and measurable growth.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-24">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-8">
          {CASE_STUDIES.map((cs) => (
            <CaseStudyBannerCard
              key={cs.slug}
              item={cs}
              onWatchVideo={(item) =>
                setActiveVideo({
                  youtubeId: item.youtubeId!,

                  title: item.title,
                })
              }
            />
          ))}
        </div>
      </section>

      <VideoModal
        youtubeId={activeVideo?.youtubeId || null}
        localVideoSrc={activeVideo?.localVideoSrc}
        title={activeVideo?.title}
        onClose={() => setActiveVideo(null)}
      />
    </div>
  );
}

export function CaseStudyDetailPage({ slug }: { slug: string }) {
  const cs = CASE_STUDIES.find((c) => c.slug === slug) || CASE_STUDIES[0];
  const others = CASE_STUDIES.filter((c) => c.slug !== cs.slug).slice(0, 2);
  const [activeVideo, setActiveVideo] = useState<{
    youtubeId: string;
    localVideoSrc?: string | null;
    title: string;
  } | null>(null);

  return (
    <div className="bg-[#060911] text-[#f8fafc] pt-[72px]">
      <section className="py-14 md:py-24 border-b border-white/15">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 space-y-8 sm:space-y-10">
          <SectionTag label="CASE STUDY" variant="blue" />
          <h1 className="font-display text-3xl sm:text-5xl lg:text-[56px] font-semibold leading-[1.06] tracking-[-0.03em]">
            {cs.title}
          </h1>

          {/* Specs Metadata Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 py-6 border-y border-white/15">
            <div>
              <span className="font-mono-qt text-[11px] uppercase text-slate-400">COMPANY</span>
              <p className="mt-1 font-medium text-white">{cs.company}</p>
            </div>
            <div className="sm:col-span-2">
              <span className="font-mono-qt text-[11px] uppercase text-slate-400">SERVICES</span>
              <p className="mt-1 text-sm text-slate-200">{cs.services}</p>
            </div>
            <div>
              <span className="font-mono-qt text-[11px] uppercase text-slate-400">INDUSTRY</span>
              <p className="mt-1 font-medium text-white">{cs.industry}</p>
            </div>
            <div>
              <span className="font-mono-qt text-[11px] uppercase text-slate-400">YEAR</span>
              <p className="mt-1 font-medium text-white">
                {cs.year}
                {cs.website ? ` · ${cs.website}` : ""}
              </p>
            </div>
          </div>

          {/* Hero Cover + Stats */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 overflow-hidden border border-white/20 bg-[#101829] aspect-[16/10]">
              <ResilientImg src={cs.coverImage} priority alt={cs.title} className="w-full h-full object-cover" />
            </div>
            <div className="lg:col-span-5 bg-[#101829] border border-white/15 p-6 sm:p-7 flex flex-col justify-between space-y-6">
              <p className="text-base leading-relaxed text-slate-200">{cs.overview}</p>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/15">
                {cs.stats.map((s) => (
                  <div key={s.value}>
                    <p className="font-display text-2xl sm:text-3xl font-bold text-[#7dd3fc] tabular-nums">
                      {s.value}
                    </p>
                    <p className="text-xs text-slate-300 mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-white/15">
                <ResilientImg
                  src={cs.authorPhoto}
                  alt={cs.authorName}
                  className="w-12 h-12 object-cover border border-white/20"
                />
                <div>
                  <p className="font-semibold text-white">{cs.authorName}</p>
                  <p className="font-mono-qt text-[11px] uppercase text-slate-300">
                    {cs.authorRole}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Narrative Body */}
      <section className="bg-white text-[#0f172a] py-16 md:py-20">
        <div className="max-w-[960px] mx-auto px-5 md:px-10 space-y-6">
          <blockquote className="bg-[#0b56b8] text-white p-6 sm:p-7 text-lg sm:text-xl leading-relaxed">
            {cs.quote}
          </blockquote>

          {cs.bodyLines.map((line, i) => {
            const kind = classifyArticleLine(line);
            if (kind === "heading") {
              return (
                <h2
                  key={i}
                  className="font-display text-2xl sm:text-3xl font-semibold text-[#0f172a] pt-6"
                >
                  {line}
                </h2>
              );
            }
            if (kind === "quote") {
              return (
                <blockquote
                  key={i}
                  className="bg-slate-100 border border-slate-300 p-6 text-lg italic text-[#0f172a]"
                >
                  {line}
                </blockquote>
              );
            }
            return (
              <p key={i} className="text-base leading-relaxed text-slate-700">
                {line}
              </p>
            );
          })}

          {cs.gallery.length > 0 && (
            <div className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              {cs.gallery.map((img) => (
                <div key={img} className="aspect-[3/4] overflow-hidden border border-slate-300 bg-slate-100">
                  <ResilientImg src={img} alt={cs.company} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          )}

          {cs.youtubeId && cs.videoThumbnail && (
            <div className="pt-8 space-y-3">
              <h3 className="font-display text-2xl font-semibold">Watch Client Story</h3>
              <VideoPlayTrigger
                thumbnail={cs.videoThumbnail}
                alt={`Video story: ${cs.title}`}
                label={`Play video story: ${cs.title}`}
                className="aspect-video"
                onPlay={() =>
                  setActiveVideo({
                    youtubeId: cs.youtubeId!,

                    title: cs.title,
                  })
                }
              />
            </div>
          )}
        </div>
      </section>

      {/* More Cases */}
      <section className="bg-[#060911] text-white py-16 md:py-20 border-t border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-semibold">More client projects</h2>
            <SplitCtaLink to="/case-studies" label="View all case studies" size="sm" />
          </div>

          <div className="space-y-6">
            {others.map((o) => (
              <CaseStudyBannerCard key={o.slug} item={o} />
            ))}
          </div>
        </div>
      </section>

      <VideoModal
        youtubeId={activeVideo?.youtubeId || null}
        localVideoSrc={activeVideo?.localVideoSrc}
        title={activeVideo?.title}
        onClose={() => setActiveVideo(null)}
      />
    </div>
  );
}
