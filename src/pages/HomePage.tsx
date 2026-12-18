import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Award, ChevronRight, Globe2, Play, Users } from "lucide-react";
import {
  HERO_DATA,
  HOME_ABOUT,
  HOME_EXPERIENCE,
  HOME_FAQS,
  HOME_INDUSTRIES,
  STRENGTH_NUMBERS,
} from "../data/siteData";
import { BACKGROUND_VIDEO_VARIANTS, COMPANY_ASSETS } from "../data/companyAssets";
import { BLOG_ARTICLES } from "../data/blogsData";
import { AppLink } from "../context/RouterContext";
import {
  AmbientVideoPlayer,
  FaqAccordionList,
  ResilientImg,
  SectionTag,
  SplitCtaLink,
  VideoModal,
} from "../components/Primitives";
import { ServicesStack } from "../components/ServicesStack";
import { InteractiveProcess } from "../components/InteractiveProcess";
import { TestimonialFolio } from "../components/TestimonialFolio";

const STRENGTH_ICONS = [Award, Globe2, Users];

export function HomePage() {
  const [activeVideo, setActiveVideo] = useState<{
    youtubeId: string | null;
    localVideoSrc?: string | null;
    title: string;
  } | null>(null);

  const heroVideo = useRef<HTMLVideoElement>(null);
  const [heroPlaying, setHeroPlaying] = useState(false);
  const reducedMotion = useReducedMotion();
  const [posterPainted, setPosterPainted] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setPosterPainted(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const loadBackgroundVideo = posterPainted && COMPANY_ASSETS.heroVideo && !reducedMotion;
  const backgroundVariant = BACKGROUND_VIDEO_VARIANTS[COMPANY_ASSETS.heroVideo];
  const toggleHeroVideo = () => {
    const video = heroVideo.current;
    if (!video) return;
    if (video.paused) void video.play().catch(() => {});
    else video.pause();
  };

  const featuredPosts = BLOG_ARTICLES.slice(0, 3);

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[88vh] md:min-h-[92vh] bg-[#060911] overflow-hidden flex flex-col justify-end pt-[96px] pb-12 md:pb-16">
        {loadBackgroundVideo ? (
          <video
            ref={heroVideo}
            poster={COMPANY_ASSETS.heroPhoto || undefined}
            autoPlay
            loop
            muted
            playsInline
            aria-hidden="true"
            onPlay={() => setHeroPlaying(true)}
            onPause={() => setHeroPlaying(false)}
            className="absolute inset-0 w-full h-full object-cover opacity-60 pointer-events-none"
          >
            {backgroundVariant && <source src={backgroundVariant} type="video/mp4" />}
            <source src={COMPANY_ASSETS.heroVideo} type="video/mp4" />
          </video>
        ) : COMPANY_ASSETS.heroPhoto && (
          <img src={COMPANY_ASSETS.heroPhoto} alt="" fetchPriority="high" className="absolute inset-0 w-full h-full object-cover opacity-60" />
        )}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#060911] via-[#060911]/65 to-[#060911]/30 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 md:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
            <div className="flex items-center -space-x-3" aria-hidden="true">
              {HERO_DATA.avatars.map((avatar) => (
                <ResilientImg key={avatar.src} src={avatar.src} alt=""
                  className="relative w-11 h-11 md:w-14 md:h-14 rounded-full border-2 border-white/90 bg-[#101829] object-cover" />
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {loadBackgroundVideo && (
                <button type="button" onClick={toggleHeroVideo}
                  className="border border-white/30 bg-[#060911]/85 px-3 py-2 text-sm hover:bg-[#0b56b8]">
                  {heroPlaying ? "Pause background video" : "Play background video"}
                </button>
              )}
              {COMPANY_ASSETS.showreel && (
                <button type="button"
                  onClick={() => setActiveVideo({ youtubeId: null, localVideoSrc: COMPANY_ASSETS.showreel, title: "Quantira Technologies showreel" })}
                  className="inline-flex items-center gap-2 border border-white/30 bg-[#060911]/85 px-4 py-2 text-sm hover:bg-[#0b56b8]">
                  <Play className="w-4 h-4 text-[#38bdf8]" aria-hidden="true" />
                  Watch showreel
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-7">
              <h1 className="font-display text-[38px] sm:text-6xl lg:text-[80px] font-semibold leading-[0.95] tracking-[-0.04em] text-white">
                <span className="block">{HERO_DATA.headlineLine1}</span>
                <span className="block">{HERO_DATA.headlineLine2}</span>
                <span className="block mt-2">{HERO_DATA.headlineLine3}</span>
              </h1>
              <div className="flex flex-wrap items-center gap-4">
                <SplitCtaLink to={HERO_DATA.ctaPath} label={HERO_DATA.ctaLabel} />
                <SplitCtaLink to="/case-studies" label="See our work" variant="dark" />
              </div>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <p className="text-[15px] md:text-base leading-relaxed text-slate-100 max-w-md lg:ml-auto">
                {HERO_DATA.subtext}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT OUR COMPANY SECTION */}
      <section className="bg-[#060911] text-[#f8fafc] py-16 md:py-28 border-t border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="flex flex-wrap items-center gap-4 pb-8 border-b border-white/15">
            <SectionTag label={HOME_ABOUT.tag} variant="light" />
          </div>

          <div className="home-scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-10 items-start">
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.05] tracking-[-0.03em] text-white">
                {HOME_ABOUT.headlinePrefix}
                <mark className="bg-[#0b56b8] text-white px-2.5 py-0.5 inline-block">
                  {HOME_ABOUT.headlineHighlight}
                </mark>
                <span className="block mt-2">{HOME_ABOUT.headlineSuffix}</span>
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <p className="text-lg md:text-xl font-medium leading-snug text-white">
                {HOME_ABOUT.leadCopy}
              </p>
              <p className="text-[15px] leading-relaxed text-slate-300">
                {HOME_ABOUT.bodyCopy}
              </p>
              <div>
                <SplitCtaLink to={HOME_ABOUT.ctaPath} label={HOME_ABOUT.ctaLabel} />
              </div>
            </div>
          </div>

          {/* Vision / Mission / Approach Cards */}
          <div className="home-scroll-reveal grid grid-cols-1 md:grid-cols-3 gap-6 mt-14 md:mt-16">
            {HOME_ABOUT.pillars.map((pillar) => (
              <motion.div
                key={pillar.title}
                whileHover={reducedMotion ? undefined : { y: -4 }}
                transition={{ duration: 0.2 }}
                className="group bg-[#0b111e] border border-white/15 hover:border-[#38bdf8] p-6 sm:p-8 space-y-5 transition-colors"
              >
                <div className="flex items-center gap-3.5">
                  <div className="grid size-10 shrink-0 place-items-center border border-[#7dd3fc]/25 bg-[#060911] motion-safe:transition-transform motion-safe:group-hover:scale-105">
                    <ResilientImg
                      src={pillar.icon}
                      alt=""
                      className="size-7 object-contain"
                    />
                  </div>
                  <h3 className="font-display text-base font-semibold text-white">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-slate-300">{pillar.description}</p>
              </motion.div>
            ))}
          </div>

          {COMPANY_ASSETS.studioReel && (
            <AmbientVideoPlayer
              src={COMPANY_ASSETS.studioReel}
              poster={COMPANY_ASSETS.studioPhoto || undefined}
              captions={COMPANY_ASSETS.studioReelCaptions || undefined}
              caption="Quantira engineering studio"
              className="home-scroll-reveal mt-10 md:mt-12"
            />
          )}
        </div>
      </section>

      {/* 3. EXPERIENCE & CLIENT LOGOS */}
      <section className="bg-[#060911] text-[#f8fafc] py-16 md:py-20 border-t border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-white/15">
            <SectionTag label={HOME_EXPERIENCE.tag} variant="light" />
            <SplitCtaLink
              to={HOME_EXPERIENCE.ctaPath}
              label={HOME_EXPERIENCE.ctaLabel}
              size="sm"
            />
          </div>

          <div className="home-scroll-reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/15 mt-10 border border-white/15">
            {HOME_EXPERIENCE.metrics.map((m) => (
              <div key={m.value + m.label} className="bg-[#0b111e] p-6 sm:p-8 space-y-2">
                <p className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white tabular-nums">
                  {m.value}
                </p>
                <p className="text-sm text-slate-300">{m.label}</p>
              </div>
            ))}
          </div>

          <div className="home-scroll-reveal mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {HOME_EXPERIENCE.clientLogos.map((logo) => (
              <div key={logo.src} className="flex h-20 items-center justify-center border border-white/15 bg-[#101829] px-4">
                <ResilientImg src={logo.src} alt={logo.alt} className="max-h-9 w-auto object-contain" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. OUR SERVICES (Slate White intro -> Deep Cobalt Service Cards) */}
      <section className="bg-[#f8fafc] text-[#0f172a] py-16 md:py-28">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="home-scroll-reveal space-y-5">
            <SectionTag label="OUR SERVICES" variant="blue" />
            <h2 className="max-w-4xl font-display text-3xl font-semibold leading-[1.06] tracking-[-0.03em] sm:text-5xl lg:text-[54px]">
              Enterprise technology services
            </h2>
          </div>

          <div className="mt-12 md:mt-14">
            <ServicesStack />
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES GRID */}
      <section className="bg-white text-[#0f172a] py-16 md:py-20 border-t border-slate-200">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="pb-6 border-b border-slate-300">
            <SectionTag label="INDUSTRIES" variant="blue" />
          </div>
          <h2 className="home-scroll-reveal mt-8 font-display text-3xl sm:text-4xl lg:text-[50px] font-semibold leading-[1.08] tracking-[-0.03em] max-w-4xl">
            Different industries. Different challenges.{" "}
            <mark className="inline-block bg-[#060911] text-white px-2.5 py-0.5">
              The right technology.
            </mark>
          </h2>

          <div className="home-scroll-reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-10 md:mt-12">
            {HOME_INDUSTRIES.map((industry) => (
              <motion.div
                key={industry.name}
                whileHover={reducedMotion ? undefined : { y: -3 }}
                transition={{ duration: 0.18 }}
                className="group bg-[#060911] text-white p-6 flex items-center gap-4 border border-slate-800 hover:bg-[#101829] hover:border-[#0b56b8] transition-colors"
              >
                <span className="w-9 h-9 bg-[#172238] border border-white/15 flex items-center justify-center shrink-0 text-[#7dd3fc] group-hover:bg-[#0b56b8] group-hover:text-white transition-colors">
                  <svg viewBox="0 0 256 256" fill="currentColor" className="w-5 h-5" aria-hidden="true">
                    <path d={industry.iconPath} />
                  </svg>
                </span>
                <span className="text-[15px] font-medium text-white leading-snug">
                  {industry.name}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR PROCESS (Minimalist Sticky Rotating Phase Arc) */}
      <InteractiveProcess />

      {/* 7. OUR STRENGTH IN NUMBERS */}
      <section className="bg-[#f8fafc] text-[#0f172a] py-16 md:py-28">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="pb-6 border-b border-slate-300">
            <SectionTag label="OUR STRENGTH IN NUMBERS" variant="blue" />
          </div>

          <h2 className="home-scroll-reveal mt-8 font-display text-3xl sm:text-5xl lg:text-[52px] font-semibold leading-[1.06] tracking-[-0.03em] max-w-3xl">
            <span className="block">Experience you can trust.</span>
            <mark className="inline-block bg-[#060911] text-white px-2.5 py-0.5 mt-1">
              Expertise you can rely on.
            </mark>
          </h2>

          <div className="home-scroll-reveal mt-10 grid grid-cols-1 gap-6 md:mt-12 md:grid-cols-3">
            {STRENGTH_NUMBERS.map((card, i) => {
              const CardIcon = STRENGTH_ICONS[i] || Award;
              return (
                <motion.div
                  key={card.tag}
                  whileHover={reducedMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="bg-[#101829] border border-white/15 hover:border-[#38bdf8] p-6 sm:p-7 flex flex-col justify-between space-y-8 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <SectionTag label={card.tag} variant="light" />
                      <span
                        className="w-9 h-9 bg-[#172238] border border-white/20 text-[#7dd3fc] flex items-center justify-center"
                        aria-hidden="true"
                      >
                        <CardIcon className="w-4 h-4" />
                      </span>
                    </div>
                    <p className="mt-6 font-display text-5xl sm:text-6xl font-bold text-white tabular-nums tracking-tight">
                      {card.value}
                    </p>
                    <h3 className="mt-3 font-display text-lg font-medium text-white leading-snug">
                      {card.headline}
                    </h3>
                  </div>
                  <ul className="space-y-2.5 pt-4 border-t border-white/15 text-sm text-slate-200">
                    {card.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-2.5">
                        <span className="w-4 h-4 rounded-full bg-white text-[#060911] inline-flex items-center justify-center shrink-0" aria-hidden="true">
                          <ChevronRight className="w-3 h-3" />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <TestimonialFolio />

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <section className="bg-[#060911] text-[#f8fafc] py-16 md:py-28 border-t border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="home-scroll-reveal lg:col-span-4">
            <h2 className="font-display text-3xl font-semibold leading-[1.06] sm:text-5xl">
              Frequently asked questions
            </h2>
          </div>

          <div className="home-scroll-reveal lg:col-span-8">
            <FaqAccordionList items={HOME_FAQS} theme="dark" defaultOpenIndex={0} />
          </div>
        </div>
      </section>

      {/* 10. BLOGS AND INSIGHTS */}
      <section className="bg-[#f8fafc] text-[#0f172a] py-16 md:py-28">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="home-scroll-reveal flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <h2 className="max-w-3xl font-display text-3xl font-semibold leading-[1.06] tracking-[-0.03em] sm:text-5xl">
              Latest insights
            </h2>
            <SplitCtaLink to="/blog" label="View all insights" size="sm" />
          </div>

          <div className="home-scroll-reveal grid grid-cols-1 md:grid-cols-3 gap-8 mt-10 md:mt-12">
            {featuredPosts.map((post) => (
              <AppLink
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group block border border-slate-300 bg-white hover:border-[#0b56b8] transition-colors"
              >
                <div className="px-5 py-3 flex items-center gap-2 border-b border-slate-200 bg-slate-100">
                  <span className="px-2 py-0.5 bg-[#0f172a] text-white font-mono-qt text-[11px] uppercase">
                    {post.date.replace(", 2026", "").toUpperCase()}
                  </span>
                  <span className="px-2 py-0.5 bg-[#0b56b8] text-white font-mono-qt text-[11px] uppercase">
                    {post.category}
                  </span>
                </div>
                <div className="aspect-[16/10] overflow-hidden bg-slate-200">
                  <ResilientImg
                    src={post.heroImage}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="font-display text-xl font-semibold leading-snug text-[#0f172a] group-hover:text-[#0b56b8] transition-colors">
                    {post.title}
                  </h3>
                  <span className="inline-flex items-center gap-2 font-mono-qt text-xs tracking-wider text-[#0f172a] group-hover:text-[#0b56b8] uppercase">
                    <span>KEEP READING</span>
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      <VideoModal
        youtubeId={activeVideo?.youtubeId || null}
        localVideoSrc={activeVideo?.localVideoSrc}
        title={activeVideo?.title}
        captions={activeVideo?.localVideoSrc === COMPANY_ASSETS.showreel ? COMPANY_ASSETS.showreelCaptions : undefined}
        onClose={() => setActiveVideo(null)}
      />
    </div>
  );
}
