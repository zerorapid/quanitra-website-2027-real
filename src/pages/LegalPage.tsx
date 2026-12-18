import { PRIVACY_LINES, TERMS_LINES } from "../data/legalData";

export function LegalPage({ type }: { type: "privacy" | "terms" }) {
  const lines = type === "privacy" ? PRIVACY_LINES : TERMS_LINES;
  const heading = lines[1];
  const effective = lines[2];
  const bodyLines = lines.slice(4);

  return (
    <div className="bg-[#060911] text-[#f8fafc] pt-[72px]">
      <section className="py-16 md:py-24 border-b border-white/15">
        <div className="max-w-[860px] mx-auto px-5 md:px-10 space-y-5">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold">{heading}</h1>
          <p className="font-mono-qt text-xs uppercase text-[#7dd3fc]">{effective}</p>
        </div>
      </section>

      <section className="bg-white text-[#0f172a] py-16 md:py-24">
        <div className="max-w-[860px] mx-auto px-5 md:px-10 space-y-4">
          {bodyLines.map((line, i) => {
            const isHeader =
              /^\d+\.\s/.test(line) ||
              (line.endsWith(":") && line.length < 48);
            return isHeader ? (
              <h2 key={i} className="font-display text-xl font-semibold pt-4 text-[#0f172a]">
                {line}
              </h2>
            ) : (
              <p key={i} className="text-base leading-relaxed text-slate-700">
                {line}
              </p>
            );
          })}
        </div>
      </section>
    </div>
  );
}
