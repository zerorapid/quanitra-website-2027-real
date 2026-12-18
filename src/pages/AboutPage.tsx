import { SITE_BRAND } from "../data/siteData";
import { navigateTabs } from "../components/tabs";
import { AmbientVideoPlayer } from "../components/Primitives";
import { COMPANY_ASSETS } from "../data/companyAssets";
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight, Globe2, Layers, ShieldCheck } from "lucide-react";
import {
  ABOUT_AWARDS,
  ABOUT_BACKGROUND,
  ABOUT_FOUNDERS,
  FOUNDING_LEADERS,
  ABOUT_HERO,
  ABOUT_MISSION_VISION,
  ABOUT_TEAM,
  ABOUT_TIMELINE,
  SCALE_VALUES,
} from "../data/aboutData";
import { AppLink } from "../context/RouterContext";
import {
  ResilientImg,
  SectionTag,
  SplitCtaLink,
} from "../components/Primitives";
import { BrandShapesGrid, ShapeMark, type ShapeMarkName } from "../components/ShapesGallery";

const SCALE_SHAPES: ShapeMarkName[] = ["layers", "compass", "chevrons", "prism", "hub"];

const PRACTICE_MAP_NODES: { code: string; title: string; shape: ShapeMarkName; to: string }[] = [
  { code: "01", title: "IT & Cloud Infrastructure", shape: "layers", to: "/services/it-solutions" },
  { code: "02", title: "Oracle ERP & Fusion Cloud", shape: "hub", to: "/services/oracle-erp" },
  { code: "03", title: "Software & SaaS Engineering", shape: "prism", to: "/services/software-development" },
  { code: "04", title: "Digital Growth & SEO", shape: "spark", to: "/services/digital-marketing" },
  { code: "05", title: "Banking & Fintech Rails", shape: "compass", to: "/services/banking-fintech" },
  { code: "06", title: "Data & Analytics", shape: "node", to: "/services/data-analytics" },
];

export function AboutPage() {
  const [timelineIdx, setTimelineIdx] = useState(4); // Default spotlight on 2026 relaunch or navigable
  const [mvTab, setMvTab] = useState<"mission" | "vision" | "ceo">("mission");
  const [founderIdx, setFounderIdx] = useState(0);

  const visibleMilestone = ABOUT_TIMELINE[timelineIdx];
  const activeFounder = ABOUT_FOUNDERS[founderIdx];

  return (
    <div className="bg-[#060911] text-[#f8fafc] pt-[72px]">
      {/* 1. VISUAL HERO SPLIT + REEL + KPI MATRIX */}
      <section className="py-12 md:py-16 border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionTag label="ABOUT QUANTIRA TECHNOLOGIES" variant="light" />
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.04] tracking-[-0.03em] text-white text-balance">
              {ABOUT_HERO.title}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-slate-200 max-w-xl">
              {ABOUT_HERO.summary}
            </p>

            {/* Official Quantira Brand Lockup */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-[#0b111e] border border-white/15 p-4 sm:p-5">
              <div className="sm:col-span-5 flex items-center">
                <img
                  src={SITE_BRAND.logoOnDark}
                  alt="Quantira Technologies official logo"
                  referrerPolicy="no-referrer"
                  className="h-10 sm:h-12 w-auto object-contain"
                />
              </div>
              <div className="sm:col-span-7 sm:text-right space-y-0.5">
                <p className="font-mono-qt text-[11px] uppercase tracking-[0.16em] text-[#7dd3fc]">
                  CHARTER 2007 · REBUILT 2026
                </p>
                <p className="font-display text-sm sm:text-base font-medium text-white">
                  Hyderabad HQ · India &amp; UAE Delivery
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <SplitCtaLink to="/contact" label="Request a briefing" size="sm" />
              <SplitCtaLink to="/culture" label="Our Culture" variant="dark" size="sm" />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            {COMPANY_ASSETS.aboutReel ? (
              <AmbientVideoPlayer src={COMPANY_ASSETS.aboutReel} poster={COMPANY_ASSETS.studioPhoto}
                caption="Quantira studio reel" />
            ) : COMPANY_ASSETS.studioPhoto ? (
              <ResilientImg src={COMPANY_ASSETS.studioPhoto} alt="" className="aspect-video w-full object-cover" />
            ) : (
              <ResilientImg src="/assets/illustrations/quantira-collaboration.svg" alt="" className="aspect-video w-full object-contain bg-[#f8fafc]" />
            )}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/15 border border-white/15">
              {[
                { val: "50+", lbl: "Yrs Leadership" },
                { val: "109+", lbl: "Specialists" },
                { val: "6", lbl: "Practices" },
                { val: "24/7", lbl: "Managed SRE" },
              ].map((stat) => (
                <div key={stat.lbl} className="bg-[#0b111e] px-4 py-3.5">
                  <p className="font-display text-2xl font-bold text-[#7dd3fc] tabular-nums">
                    {stat.val}
                  </p>
                  <p className="font-mono-qt text-[10px] uppercase tracking-wider text-slate-300 mt-0.5">
                    {stat.lbl}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. VISUAL PRACTICE ECOSYSTEM & HQ ARCHITECTURE DIAGRAM */}
      <section className="py-14 md:py-20 border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Left Visual Column: Studio Photography + Architectural Shape Anchor */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <SectionTag label={ABOUT_BACKGROUND.tag} variant="light" />
              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-white text-balance">
                {ABOUT_BACKGROUND.headline}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                {ABOUT_BACKGROUND.description}
              </p>
            </div>

            <div className="grid grid-cols-12 gap-3 items-stretch">
              <div className="col-span-8 overflow-hidden border border-white/15 aspect-[16/10] bg-[#101829]">
                <ResilientImg
                  src={ABOUT_HERO.photo}
                  alt={ABOUT_HERO.photoAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="col-span-4 flex items-center justify-center bg-[#0b111e] border border-white/15 p-2">
                <BrandShapesGrid compact />
              </div>
            </div>
          </div>

          {/* Right Visual Column: Interactive 6-Practice Architecture Hub Diagram */}
          <div className="lg:col-span-7 bg-[#0b111e] border border-white/15 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4">
              <div>
                <p className="font-mono-qt text-[11px] uppercase tracking-[0.14em] text-[#7dd3fc]">
                  SYSTEMS ARCHITECTURE MATRIX
                </p>
                <p className="font-display text-lg font-semibold text-white mt-0.5">
                  Six integrated practices under one governance model
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs font-mono-qt text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <Globe2 className="w-4 h-4 text-[#38bdf8]" aria-hidden="true" />
                  <span>IN · UAE</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#38bdf8]" aria-hidden="true" />
                  <span>SLA Backed</span>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {PRACTICE_MAP_NODES.map((node) => (
                <AppLink
                  key={node.code}
                  to={node.to}
                  className="group bg-[#101829] hover:bg-[#0b56b8] border border-white/15 hover:border-[#7dd3fc] p-4 flex flex-col justify-between gap-5 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-qt text-xs tabular-nums text-[#7dd3fc] group-hover:text-white">
                      {node.code}
                    </span>
                    <ShapeMark
                      name={node.shape}
                      className="w-6 h-6 text-[#38bdf8] group-hover:text-white transition-transform duration-200 group-hover:scale-110"
                    />
                  </div>
                  <div className="flex items-end justify-between gap-2">
                    <h3 className="font-display text-sm sm:text-base font-semibold text-white leading-snug">
                      {node.title}
                    </h3>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 transition-all"
                      aria-hidden="true"
                    />
                  </div>
                </AppLink>
              ))}
            </div>

            {/* 3 Visual Guarantees Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {[
                { icon: Layers, label: "Written Blueprints First" },
                { icon: ShieldCheck, label: "Principal Delivery Ownership" },
                { icon: Globe2, label: "24/7 Cross-Border Pods" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 bg-[#060911] border border-white/15 px-3.5 py-2.5 text-xs font-medium text-slate-200"
                  >
                    <Icon className="w-4 h-4 text-[#38bdf8] shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE VISUAL TIMELINE FILMSTRIP */}
      <section className="bg-[#f8fafc] text-[#0f172a] py-14 md:py-20">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-300">
            <div className="space-y-2">
              <SectionTag label="EVOLUTION 2007 – TODAY" variant="blue" />
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0f172a]">
                Two decades of engineering discipline
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setTimelineIdx((i) => (i - 1 + ABOUT_TIMELINE.length) % ABOUT_TIMELINE.length)
                }
                aria-label="Previous milestone"
                className="w-11 h-11 bg-[#060911] text-white hover:bg-[#0b56b8] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setTimelineIdx((i) => (i + 1) % ABOUT_TIMELINE.length)}
                aria-label="Next milestone"
                className="w-11 h-11 bg-[#060911] text-white hover:bg-[#0b56b8] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Active Milestone Visual Split */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 overflow-hidden border border-slate-300 aspect-[16/9] bg-slate-200 relative">
              <ResilientImg
                src={visibleMilestone.image}
                alt={visibleMilestone.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#060911]/80 to-transparent" />
              <span className="absolute left-4 bottom-4 font-mono-qt text-xs uppercase tracking-[0.14em] text-white bg-[#0b56b8] px-3 py-1">
                {visibleMilestone.metric}
              </span>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-baseline gap-4">
                <span className="font-display text-5xl sm:text-6xl font-bold tracking-tight text-[#0b56b8] tabular-nums">
                  {visibleMilestone.year}
                </span>
                <span className="font-mono-qt text-xs tracking-[0.14em] uppercase text-slate-600 tabular-nums">
                  MILESTONE {timelineIdx + 1} / {ABOUT_TIMELINE.length}
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-4xl font-semibold text-[#0f172a]">
                {visibleMilestone.title}
              </h3>
              <p className="text-base leading-relaxed text-slate-700 max-w-xl">
                {visibleMilestone.description}
              </p>
            </div>
          </div>

          {/* Clickable Visual Thumbnail Filmstrip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-8">
            {ABOUT_TIMELINE.map((m, i) => {
              const active = i === timelineIdx;
              return (
                <button
                  key={m.year + m.title}
                  type="button"
                  onClick={() => setTimelineIdx(i)}
                  aria-label={`${m.year}: ${m.title}`}
                  className={`group text-left border transition-colors cursor-pointer overflow-hidden ${
                    active
                      ? "bg-[#060911] border-[#0b56b8] text-white"
                      : "bg-white border-slate-300 text-[#0f172a] hover:border-[#0b56b8]"
                  }`}
                >
                  <div className="aspect-[16/9] overflow-hidden bg-slate-200">
                    <ResilientImg
                      src={m.image}
                      alt={m.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3">
                    <p
                      className={`font-mono-qt text-xs font-semibold tabular-nums ${
                        active ? "text-[#7dd3fc]" : "text-[#0b56b8]"
                      }`}
                    >
                      {m.year}
                    </p>
                    <p className="font-display text-xs font-medium mt-0.5 truncate">{m.title}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. PURPOSE ILLUSTRATION + S.C.A.L.E VISUAL INFOGRAPHIC */}
      <section className="py-14 md:py-20 border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Mission, vision, and managing director */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <SectionTag label={ABOUT_MISSION_VISION.tag} variant="light" />
                <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-[1.08] text-white text-balance">
                  {ABOUT_MISSION_VISION.headline}
                </h2>
              </div>

              <div className="space-y-4">
                <div
                  role="tablist" onKeyDown={navigateTabs}
                  aria-label="Mission, Vision, and Managing Director"
                  className="inline-flex border border-white/20 bg-[#0b111e] p-1 gap-1"
                >
                  {(
                    [
                      { key: "mission", label: "Mission" },
                      { key: "vision", label: "Vision" },
                      { key: "ceo", label: "Managing Director" },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={mvTab === tab.key}
                  tabIndex={mvTab === tab.key ? 0 : -1}
                  id={`mission-tab-${tab.key}`}
                  aria-controls="mission-panel"
                      onClick={() => setMvTab(tab.key)}
                      className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        mvTab === tab.key
                          ? "bg-[#0b56b8] text-white"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div id="mission-panel" role="tabpanel" aria-labelledby={`mission-tab-${mvTab}`} tabIndex={0}>
                {mvTab !== "ceo" ? (
                  <div className="bg-[#0b111e] border border-white/15 p-6 sm:p-8 flex items-start gap-5">
                    <div className="w-12 h-12 bg-[#0b56b8] text-white flex items-center justify-center shrink-0">
                      <ShapeMark
                        name={mvTab === "mission" ? "compass" : "spark"}
                        className="w-6 h-6"
                      />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display text-2xl font-semibold text-white">
                        {mvTab === "mission"
                          ? ABOUT_MISSION_VISION.mission.title
                          : ABOUT_MISSION_VISION.vision.title}
                      </h3>
                      <p className="text-base leading-relaxed text-slate-200">
                        {mvTab === "mission"
                          ? ABOUT_MISSION_VISION.mission.body
                          : ABOUT_MISSION_VISION.vision.body}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="bg-[#0b56b8] border border-[#7dd3fc]/35 p-6 sm:p-8 space-y-5">
                    <p className="text-base sm:text-lg leading-relaxed text-white">
                      {FOUNDING_LEADERS.murthy.bio}
                    </p>
                    <div className="flex items-center gap-4 pt-1">
                      <ResilientImg
                        src={FOUNDING_LEADERS.murthy.portrait}
                        alt={FOUNDING_LEADERS.murthy.name}
                        className="w-12 h-12 object-cover border border-white/35"
                      />
                      <div>
                        <p className="font-display font-semibold text-white">
                          {FOUNDING_LEADERS.murthy.name}
                        </p>
                        <p className="font-mono-qt text-xs uppercase text-[#eff6ff]">
                          {FOUNDING_LEADERS.murthy.role}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
                </div>
              </div>
            </div>

            {/* Right: Clean IllustrationKit Scene */}
            <div className="lg:col-span-6 bg-[#f8fafc] border border-white/20 flex flex-col justify-between overflow-hidden">
              <div className="p-6 sm:p-8 flex-1 flex items-center justify-center">
                <img
                  src="/assets/illustrations/quantira-strategy.svg"
                  alt="Quantira enterprise technology strategy illustration"
                  className="w-full max-w-[380px] h-auto object-contain"
                />
              </div>
              <div className="bg-[#0b111e] text-white px-6 py-4 border-t border-white/15 flex items-center justify-between gap-4">
                <span className="font-mono-qt text-xs uppercase tracking-wider text-[#7dd3fc]">
                  WRITTEN-FIRST ARCHITECTURE · CLOUD, ORACLE &amp; DATA
                </span>
                <ShapeMark name="compass" className="w-5 h-5 text-[#38bdf8] shrink-0" />
              </div>
            </div>
          </div>

          {/* Compact S·C·A·L·E Infographic Strip */}
          <div className="pt-8 border-t border-white/15 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <SectionTag label="S · C · A · L · E VALUES" variant="light" />
              <p className="text-sm text-slate-300">
                Five engineering standards behind every deployment
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {SCALE_VALUES.map((val, idx) => (
                <motion.div
                  key={val.letter + val.title}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.18 }}
                  className="bg-[#0b111e] border border-white/15 hover:border-[#38bdf8] p-5 flex flex-col justify-between gap-5 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-4xl font-bold text-[#38bdf8] leading-none">
                      {val.letter}
                    </span>
                    <ShapeMark
                      name={SCALE_SHAPES[idx % SCALE_SHAPES.length]}
                      className="w-6 h-6 text-[#7dd3fc]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <p className="font-mono-qt text-[11px] uppercase tracking-wider text-[#7dd3fc]">
                      {val.tag}
                    </p>
                    <h3 className="font-display text-base font-semibold text-white">
                      {val.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-300">{val.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE 4-FOUNDER VISUAL SPOTLIGHT */}
      <section className="bg-white text-[#0f172a] py-14 md:py-20">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-3">
              <SectionTag label="FOUNDING LEADERSHIP" variant="blue" />
              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-[1.08] text-[#0f172a]">
                Meet Quantira’s founders
              </h2>
            </div>
            <p className="font-mono-qt text-xs uppercase tracking-[0.12em] text-slate-600">
              Choose a leader to read their profile
            </p>
          </div>

          {/* 4 Portrait Selector Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3" role="tablist" onKeyDown={navigateTabs} aria-label="Founding leaders">
            {ABOUT_FOUNDERS.map((f, idx) => {
              const selected = idx === founderIdx;
              return (
                <button
                  key={f.name}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  id={`founder-tab-${idx}`}
                  aria-controls="founder-panel"
                  onClick={() => setFounderIdx(idx)}
                  className={`group text-left border transition-colors cursor-pointer overflow-hidden flex flex-col ${
                    selected
                      ? "bg-[#060911] border-[#0b56b8] text-white"
                      : "bg-slate-50 border-slate-300 text-[#0f172a] hover:border-[#0b56b8]"
                  }`}
                >
                  <div className="aspect-[4/3] overflow-hidden bg-slate-200 relative">
                    <ResilientImg
                      src={f.portrait}
                      alt={f.name}
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3.5 sm:p-4">
                    <h3 className="font-display text-base sm:text-lg font-semibold leading-tight">
                      {f.name}
                    </h3>
                    <p
                      className={`font-mono-qt text-[10px] sm:text-[11px] uppercase mt-1 truncate ${
                        selected ? "text-[#7dd3fc]" : "text-slate-600"
                      }`}
                    >
                      {f.role}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Founder Visual Dossier */}
          <div id="founder-panel" role="tabpanel" aria-labelledby={`founder-tab-${founderIdx}`} tabIndex={0} className="grid grid-cols-1 lg:grid-cols-12 border border-slate-300 bg-slate-50 overflow-hidden">
            <div className="lg:col-span-4 aspect-[4/4] lg:aspect-auto bg-slate-200 overflow-hidden">
              <ResilientImg
                src={activeFounder.portrait}
                alt={activeFounder.name}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-white">
              <div className="space-y-2 border-b border-slate-200 pb-5">
                <div className="flex flex-wrap items-center gap-3 font-mono-qt text-xs uppercase tracking-wider text-[#0b56b8] font-semibold">
                  <span>{activeFounder.role}</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0f172a]">
                  {activeFounder.name}
                </h3>
                <p className="text-base text-slate-700 leading-relaxed max-w-2xl">
                  {activeFounder.bio}
                </p>
              </div>

              {/* 4 Visual Specialization Blocks */}
              <div className="space-y-3">
                <p className="font-mono-qt text-[11px] uppercase tracking-[0.14em] text-slate-500">
                  AREAS OF FOCUS
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeFounder.focusAreas.map((spec, sIdx) => (
                    <div
                      key={spec}
                      className="flex items-center gap-3 bg-slate-50 border border-slate-200 px-4 py-3"
                    >
                      <ShapeMark
                        name={SCALE_SHAPES[sIdx % SCALE_SHAPES.length]}
                        className="w-5 h-5 text-[#0b56b8] shrink-0"
                      />
                      <span className="font-display text-sm font-medium text-[#0f172a]">
                        {spec}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. HOW WE DELIVER — 4 ILLUSTRATED OPERATING PRINCIPLES */}
      <section className="bg-[#f8fafc] text-[#0f172a] py-14 md:py-20 border-t border-slate-200">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-3">
              <SectionTag label="HOW WE DELIVER" variant="blue" />
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0f172a]">
                Operating standards built for predictability
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ABOUT_AWARDS.map((award) => (
              <motion.div
                key={award.title}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18 }}
                className="border border-slate-300 bg-white overflow-hidden flex flex-col justify-between"
              >
                <div className="h-44 bg-slate-50 border-b border-slate-200 p-4 flex items-center justify-center relative">
                  <img
                    src={award.illustration}
                    alt={award.title}
                    className="max-h-full max-w-full object-contain"
                  />
                  <span className="absolute top-3 left-3 w-8 h-8 bg-[#060911] p-1.5 flex items-center justify-center">
                    <ResilientImg
                      src={award.badge}
                      alt=""
                      className="max-w-full max-h-full object-contain"
                    />
                  </span>
                </div>
                <div className="p-5 space-y-1.5">
                  <span className="font-mono-qt text-xs text-[#0b56b8] font-semibold tabular-nums">
                    PRINCIPLE {award.year}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#0f172a]">
                    {award.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{award.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PRACTICE LEADS + COMPACT CAREERS STRIP */}
      <section className="bg-[#060911] text-white py-14 md:py-20 border-t border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-14">
          {/* Practice Leads */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-3">
                <SectionTag label="PRACTICE LEADS" variant="light" />
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
                  Principal leads powering delivery
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {ABOUT_TEAM.map((member) => (
                <div key={member.name} className="bg-[#0b111e] border border-white/15 overflow-hidden">
                  <div className="aspect-[4/4] overflow-hidden bg-[#101829]">
                    <ResilientImg
                      src={member.photo}
                      alt={member.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-4 space-y-0.5">
                    <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                      {member.name}
                    </h3>
                    <p className="font-mono-qt text-[10px] sm:text-[11px] uppercase leading-relaxed tracking-wider text-[#7dd3fc]">
                      {member.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-5 border-t border-white/15 pt-8">
            <h2 className="font-display text-2xl font-semibold text-white">Careers at Quantira</h2>
            <SplitCtaLink to="/career" label="Explore careers" size="sm" />
          </div>
        </div>
      </section>
    </div>
  );
}
