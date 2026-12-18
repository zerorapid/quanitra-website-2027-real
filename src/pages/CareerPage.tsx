import { COMPANY_ASSETS } from "../data/companyAssets";
import { ArrowRight, Check } from "lucide-react";
import { CAREER_COMPANY_BENEFITS, CAREER_OPENINGS, isCareerOpen } from "../data/careersData";
import { AppLink } from "../context/RouterContext";
import { ResilientImg, SectionTag } from "../components/Primitives";

export function CareerIndexPage() {
  const openings = CAREER_OPENINGS.filter((job) => isCareerOpen(job));
  return (
    <div className="bg-[#060911] text-[#f8fafc] pt-[72px]">
      <section className="py-20 text-center border-b border-white/15">
        <div className="max-w-[960px] mx-auto px-5 md:px-10 space-y-5">
          <SectionTag label="CAREERS" variant="light" />
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-semibold leading-[1.05] tracking-[-0.03em]">
            Build mission-critical systems with senior ownership
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            Join architects, engineers, Oracle leads, and growth strategists collaborating out of Hyderabad across enterprise IT, fintech, and software delivery.
          </p>
        </div>
      </section>

      <section className="bg-[#f8fafc] text-[#0f172a] py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-[1.08] max-w-2xl">
            Open positions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            {openings.length === 0 && <p className="text-slate-700">There are no current openings.</p>}
            {openings.map((job) => (
              <AppLink
                key={job.slug}
                to={`/career/${job.slug}`}
                className="group bg-[#0b56b8] hover:bg-[#084392] text-white border border-[#1d4ed8]/60 p-8 flex flex-col justify-between gap-8 transition-colors"
              >
                <div className="space-y-4">
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                    {job.roleName}
                  </h3>
                  <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono-qt text-xs uppercase text-[#eff6ff]">
                    <span>{job.type}</span>
                    <span aria-hidden="true">·</span>
                    <span>{job.salary}</span>
                    <span aria-hidden="true">·</span>
                    <span>{job.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{job.deadline.replace(", 12:00 AM", "")}</span>
                  </div>
                </div>

                <span className="inline-flex items-center gap-2 font-mono-qt text-xs tracking-wider uppercase text-white">
                  <span>View Job Details</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#060911] text-white py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <SectionTag label="BENEFITS" variant="light" />
          <h2 className="mt-6 font-display text-3xl sm:text-4xl font-semibold max-w-2xl">
            Benefits that support you inside and outside of work
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
            {CAREER_COMPANY_BENEFITS.map((benefit, i) => (
              <div
                key={benefit}
                className="bg-[#0b111e] border border-white/15 p-6 space-y-3"
              >
                <span className="font-mono-qt text-xs text-[#7dd3fc]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-lg font-semibold text-white">{benefit}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function CareerDetailPage({ slug }: { slug: string }) {
  const job = CAREER_OPENINGS.find((c) => c.slug === slug) || CAREER_OPENINGS[0];
  const others = CAREER_OPENINGS.filter((c) => c.slug !== job.slug && isCareerOpen(c));

  const open = isCareerOpen(job);

  return (
    <div className="bg-[#060911] text-[#f8fafc] pt-[72px]">
      <section className="py-16 md:py-24 border-b border-white/15">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <SectionTag label="JOB DETAILS" variant="blue" />
            <h1 className="font-display text-3xl sm:text-5xl font-semibold leading-[1.06] tracking-[-0.03em]">
              {job.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">{job.intro}</p>
            <div className="aspect-[16/10] overflow-hidden border border-white/20 bg-[#101829]">
              <ResilientImg
                src={job.heroImage} priority
                alt={job.roleName}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <aside className="lg:col-span-5 bg-[#0b111e] border border-white/20 p-7 space-y-6">
            <h2 className="font-display text-2xl font-semibold">Position details</h2>
            <dl className="divide-y divide-white/15 text-sm">
              <div className="py-3 flex justify-between gap-4">
                <dt className="font-mono-qt text-xs uppercase text-slate-300">TYPE</dt>
                <dd className="font-medium text-white">{job.type}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="font-mono-qt text-xs uppercase text-slate-300">SALARY</dt>
                <dd className="font-medium text-white tabular-nums">{job.salary}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="font-mono-qt text-xs uppercase text-slate-300">LOCATION</dt>
                <dd className="font-medium text-white">{job.location}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="font-mono-qt text-xs uppercase text-slate-300">DEADLINE</dt>
                <dd className="font-medium text-white">{job.deadline}</dd>
              </div>
            </dl>
            {open && COMPANY_ASSETS.careersEmail ? (
              <div className="space-y-3">
                <p className="text-sm text-slate-300">{job.applyPrompt}</p>
                <a href={`mailto:${COMPANY_ASSETS.careersEmail}?subject=${encodeURIComponent(job.roleName)}`}
                  className="inline-block border border-white/25 bg-[#060911] px-5 py-3 text-white">
                  Apply by email
                </a>
              </div>
            ) : (
              <p className="text-sm font-medium">{open ? "Application details will be posted here." : "Applications are closed."}</p>
            )}
            <blockquote className="text-sm italic text-slate-300 pt-2">{job.quote}</blockquote>
          </aside>
        </div>
      </section>

      <section className="bg-white text-[#0f172a] py-20">
        <div className="max-w-[960px] mx-auto px-5 md:px-10 space-y-12">
          <div className="space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold">Responsibilities</h2>
            <p className="text-base text-slate-700">{job.responsibilitiesIntro}</p>
            <ul className="space-y-2.5">
              {job.responsibilities.map((r) => (
                <li key={r} className="flex items-start gap-3 text-sm sm:text-base text-slate-800">
                  <Check className="w-4 h-4 text-[#0b56b8] shrink-0 mt-1" aria-hidden="true" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 pt-6 border-t border-slate-200">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold">Qualifications</h2>
            <p className="text-base text-slate-700">{job.qualificationsIntro}</p>
            <ul className="space-y-2.5">
              {job.qualifications.map((q) => (
                <li key={q} className="flex items-start gap-3 text-sm sm:text-base text-slate-800">
                  <Check className="w-4 h-4 text-[#0b56b8] shrink-0 mt-1" aria-hidden="true" />
                  <span>{q}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 pt-6 border-t border-slate-200">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold">Benefits</h2>
            <p className="text-base text-slate-700">{job.benefitsIntro}</p>
            <ul className="space-y-2.5">
              {job.benefits.map((b) => (
                <li key={b} className="flex items-start gap-3 text-sm sm:text-base text-slate-800">
                  <Check className="w-4 h-4 text-[#0b56b8] shrink-0 mt-1" aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-100 border border-slate-300 p-7 space-y-3">
            <h2 className="font-display text-xl font-semibold">Salary and Position Details</h2>
            {job.salaryDetails.map((d) => (
              <p key={d} className="text-sm text-slate-800">
                {d}
              </p>
            ))}
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-semibold">{job.whyJoinTitle}</h2>
            <p className="text-base text-slate-700 leading-relaxed">{job.whyJoinBody}</p>
          </div>
        </div>
      </section>

      {others.length > 0 && <section className="bg-[#060911] text-white py-20 border-t border-white/15">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10 space-y-8">
          <SectionTag label="OPEN POSITIONS" variant="light" />
          <h2 className="font-display text-3xl font-semibold">
            Explore more open positions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {others.map((o) => (
              <AppLink
                key={o.slug}
                to={`/career/${o.slug}`}
                className="group bg-[#0b111e] border border-white/15 hover:border-[#38bdf8] p-6 space-y-4 transition-colors"
              >
                <h3 className="font-display text-xl font-semibold text-white group-hover:text-[#7dd3fc]">
                  {o.roleName}
                </h3>
                <p className="font-mono-qt text-xs text-slate-300">
                  {o.type} · {o.salary} · {o.location}
                </p>
                <span className="inline-flex items-center gap-2 font-mono-qt text-xs uppercase text-[#7dd3fc]">
                  <span>VIEW JOB DETAILS</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </AppLink>
            ))}
          </div>
        </div>
      </section>}

    </div>
  );
}
