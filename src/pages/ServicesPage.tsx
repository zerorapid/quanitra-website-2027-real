import { COMPANY_ASSETS } from "../data/companyAssets";
import { AmbientVideoPlayer } from "../components/Primitives";
import { motion } from "motion/react";
import { ArrowRight, Check, Layers, Sparkles } from "lucide-react";
import { SERVICES } from "../data/servicesData";
import { AppLink } from "../context/RouterContext";
import {
  FaqAccordionList,
  ResilientImg,
  SectionTag,
  SplitCtaLink,
} from "../components/Primitives";
import { ServicesStack } from "../components/ServicesStack";

export function ServicesIndexPage() {
  return (
    <div className="bg-[#060911] text-[#f8fafc] pt-[72px]">
      <section className="py-16 md:py-24 text-center border-b border-white/15">
        <div className="max-w-[1100px] mx-auto px-5 md:px-10 space-y-6">
          <SectionTag label="OUR SERVICES" variant="light" />
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-semibold leading-[1.04] tracking-[-0.03em] text-white text-balance">
            Enterprise IT, Oracle ERP, Software, Fintech, Data &amp; Digital Growth
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Explore Quantira Technologies across six integrated practices built in Hyderabad to serve ambitious organizations across India, the UAE, and global markets.
          </p>
          {COMPANY_ASSETS.servicesReel && (
            <div className="pt-4 max-w-4xl mx-auto text-left">
              <AmbientVideoPlayer src={COMPANY_ASSETS.servicesReel} poster={COMPANY_ASSETS.heroPhoto}
                caption="Quantira services overview" />
            </div>
          )}

        </div>
      </section>

      <section className="bg-[#f8fafc] py-14 md:py-24">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <ServicesStack heading="h2" />
        </div>
      </section>
    </div>
  );
}

export function ServiceDetailPage({ slug }: { slug: string }) {
  const service = SERVICES.find((s) => s.slug === slug) || SERVICES[0];
  const d = service.detail;
  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <div className="bg-[#060911] text-[#f8fafc] pt-[72px]">
      {/* Hero */}
      <section className="py-14 md:py-24 border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <SectionTag label={d.tag} variant="blue" />
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[56px] font-semibold leading-[1.06] tracking-[-0.03em] text-white">
              {d.headline}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-slate-200 max-w-2xl">
              {d.lead}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <SplitCtaLink to="/contact" label="Let's Connect" />
            </div>
            {d.heroQuote && (
              <blockquote className="pt-4 text-lg font-medium text-[#7dd3fc] italic">
                {d.heroQuote}
              </blockquote>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#0b56b8] p-4 border border-white/25">
              <div className="aspect-[4/3] overflow-hidden bg-[#060911]">
                <ResilientImg
                  src={service.photo} priority
                  alt={service.photoAlt || service.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-4 flex items-center justify-between text-xs font-mono-qt text-white">
                <span>{service.title}</span>
                <span>{service.subItems.length} CAPABILITIES</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Band */}
      <section className="bg-[#0b111e] py-10 md:py-12 border-b border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {service.subItems.map((cap, idx) => (
              <motion.div
                key={cap}
                whileHover={{ x: 3 }}
                transition={{ duration: 0.16 }}
                className="border border-white/15 hover:border-[#38bdf8] bg-[#060911] px-4 py-3.5 flex items-center gap-3 font-mono-qt text-xs tracking-wider transition-colors"
              >
                <span className="text-[#7dd3fc] tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-white">{cap}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why It Matters + Process */}
      <section className="bg-white text-[#0f172a] py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 space-y-14 md:space-y-16">
          <div className="space-y-5">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0f172a]">
              {d.whyHeading}
            </h2>
            <p className="text-base leading-relaxed text-slate-700">{d.whyIntro}</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {d.whyBullets.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-3 p-4 bg-slate-100 border border-slate-300 text-sm font-medium text-[#0f172a]"
                >
                  <Check className="w-4 h-4 text-[#0b56b8] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            {d.whyOutro && <p className="text-base text-slate-700 pt-2">{d.whyOutro}</p>}
          </div>

          <div className="space-y-8 pt-6 border-t border-slate-200">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0f172a]">
              {d.procHeading}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {d.processSteps.map((step, i) => (
                <motion.div
                  key={step.title}
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.18 }}
                  className="bg-[#060911] text-white p-6 sm:p-7 space-y-3 border border-slate-800 hover:border-[#0b56b8]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono-qt text-xs text-[#7dd3fc] uppercase">
                      0{i + 1}
                    </span>
                    <Layers className="w-4 h-4 text-[#38bdf8]" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-semibold">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-300">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="space-y-8 pt-6 border-t border-slate-200">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0f172a]">
              {d.benHeading}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {d.benefits.map((b) => (
                <div key={b.title} className="border border-slate-300 p-6 space-y-2 bg-slate-50">
                  <div className="flex items-center gap-2 text-[#0b56b8]">
                    <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-lg font-semibold text-[#0f172a]">{b.title}</h3>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">{b.description}</p>
                </div>
              ))}
            </div>
            {d.benQuote && (
              <blockquote className="bg-[#0b56b8] text-white p-6 text-lg font-medium italic">
                {d.benQuote}
              </blockquote>
            )}
          </div>

          <div className="space-y-5 pt-6 border-t border-slate-200">
            <h2 className="font-display text-3xl font-semibold text-[#0f172a]">
              {d.whoHeading}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {d.whoList.map((item) => (
                <li
                  key={item}
                  className="p-4 border border-slate-300 bg-white flex items-center gap-3 text-sm font-medium text-[#0f172a]"
                >
                  <span className="w-2 h-2 bg-[#0b56b8] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {d.tiers.length > 0 && (
      <section id="pricing" tabIndex={-1} className="bg-[#060911] text-white py-16 md:py-24 border-y border-white/15">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10">
          <SectionTag label="ENGAGEMENT MODELS" variant="light" />
          <h2 className="mt-5 font-display text-3xl sm:text-4xl font-semibold">
            {d.priceHeading}
          </h2>
          <p className="mt-2 text-base text-slate-300">{d.priceSubheading}</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            {d.tiers.map((tier, idx) => (
              <div
                key={tier.name}
                className={`p-6 sm:p-7 flex flex-col justify-between space-y-8 border ${
                  idx === 1
                    ? "bg-[#0b56b8] border-[#38bdf8] text-white"
                    : "bg-[#101829] border-white/20 text-white"
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-white/25">
                    <h3 className="font-display text-xl font-semibold">{tier.name}</h3>
                    <span className="font-display text-2xl sm:text-3xl font-bold tabular-nums shrink-0">
                      {tier.price}
                    </span>
                  </div>
                  <ul className="space-y-2.5 text-sm">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <SplitCtaLink
                  to="/contact"
                  label="Request Proposal"
                  variant={idx === 1 ? "dark" : "blue"}
                  size="sm"
                  className="w-full justify-between"
                />
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm text-slate-300">{d.pricingNote}</p>
        </div>
      </section>
      )}

      {/* Optimized Service FAQs */}
      <section className="bg-[#f8fafc] text-[#0f172a] py-16 md:py-20">
        <div className="max-w-[1000px] mx-auto px-5 md:px-10 space-y-8">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">Frequently asked questions</h2>

          <FaqAccordionList items={d.faqs} theme="light" defaultOpenIndex={0} />

          <div className="pt-8 border-t border-slate-300 space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold">{d.finalHeading}</h2>
            <p className="text-base text-slate-700 leading-relaxed">{d.finalBody}</p>
            <div className="bg-[#060911] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border border-slate-800">
              <div className="space-y-2 max-w-xl">
                <h3 className="font-display text-2xl font-semibold">{d.ctaHeading}</h3>
                <p className="text-sm text-slate-300">{d.ctaBody}</p>
              </div>
              <SplitCtaLink to="/contact" label="Contact Us" />
            </div>
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="bg-[#0b111e] py-16 border-t border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <SectionTag label="OTHER PRACTICES" variant="light" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-8">
            {otherServices.map((s) => (
              <AppLink
                key={s.slug}
                to={`/services/${s.slug}`}
                className="group border border-white/20 bg-[#060911] hover:bg-[#0b56b8] p-5 flex flex-col justify-between gap-4 transition-colors"
              >
                <span className="font-display text-lg font-semibold text-white">{s.title}</span>
                <span className="inline-flex items-center gap-2 font-mono-qt text-xs uppercase text-slate-200 group-hover:text-white">
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </AppLink>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
