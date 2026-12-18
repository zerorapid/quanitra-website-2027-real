import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import type { ServiceItem } from "../data/servicesData";
import { AppLink } from "../context/RouterContext";
import { ResilientImg } from "./Primitives";

export function ServiceShowcaseCard({
  service,
  heading: Heading = "h3",
  compact = false,
}: {
  service: ServiceItem;
  heading?: "h2" | "h3";
  compact?: boolean;
}) {
  return (
    <article className={`group/card bg-[#0b56b8] text-white p-5 sm:p-8 border border-[#1d4ed8]/60 transition-colors hover:border-[#93c5fd] ${compact ? "lg:p-7" : "lg:p-12"}`}>
      {/* Header Row: White Icon Square + High-Contrast Service Title & Summary */}
      <div className="flex flex-col sm:flex-row gap-5 sm:gap-8 items-start pb-7 sm:pb-8 border-b border-white/25">
        <motion.div
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.18 }}
          className={`relative w-20 h-20 sm:w-[104px] sm:h-[104px] bg-white p-3.5 sm:p-4 shrink-0 flex items-center justify-center shadow-sm ${compact ? "lg:w-24 lg:h-24" : "md:w-[120px] md:h-[120px]"}`}
        >
          <ResilientImg
            src={service.icon}
            alt={`${service.title} icon`}
            className="w-full h-full object-contain transition-transform duration-300 group-hover/card:scale-105"
          />
        </motion.div>
        <div className="flex-1 space-y-2.5 sm:space-y-3">
          <Heading className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-white">
            {service.title}
          </Heading>
          <p className="text-[15px] sm:text-base leading-relaxed text-[#eff6ff] font-normal max-w-2xl">
            {service.summary}
          </p>
        </div>
      </div>

      {/* Body Row: Crisp Architectural Photo Left + 01-09 Capabilities & CTA Right */}
      <div className={`pt-7 sm:pt-8 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-start ${compact ? "lg:pt-6" : ""}`}>
        <div className="lg:col-span-5 relative border border-white/25 p-2.5 sm:p-3 bg-[#084392]">
          <div className="relative overflow-hidden aspect-[4/3] bg-[#060911]">
            <ResilientImg
              src={service.photo}
              alt={service.photoAlt}
              className="w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-[1.03]"
            />
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between">
          <ul className="divide-y divide-white/20">
            {service.subItems.map((item, idx) => (
              <li
                key={item}
                className={`flex items-center gap-3.5 sm:gap-4 py-2.5 text-xs sm:text-[13px] font-mono-qt tracking-[0.06em] ${compact ? "lg:py-2" : ""}`}
              >
                <span className="text-[#dbeafe] tabular-nums w-6 shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-white font-medium">{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-6">
            <AppLink
              to={`/services/${service.slug}`}
              className="group inline-flex items-center gap-2.5 px-5 py-3 bg-[#060911] text-white border border-white/20 hover:bg-white hover:text-[#0f172a] text-sm font-display font-medium transition-colors"
            >
              <span>Explore {service.title}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </AppLink>
          </div>
        </div>
      </div>
    </article>
  );
}
