import { Mail, MapPin } from "lucide-react";
import { COMPANY_ASSETS } from "../data/companyAssets";
import { FOOTER_DATA } from "../data/siteData";
import { AppLink } from "../context/RouterContext";
import { ContactForm } from "../components/ContactForm";
import { SectionTag } from "../components/Primitives";

export function ContactPage() {
  return (
    <div className="bg-[#060911] text-[#f8fafc] pt-[72px]">
      <section className="py-16 md:py-24 border-b border-white/15">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-start">
          <div className="space-y-6">
            <SectionTag label="CONTACT" variant="light" />
            <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-tight">
              Talk with Quantira Technologies
            </h1>
            <p className="text-lg text-slate-300 max-w-xl">
              Tell us what you’re working on and where you need support. Include the systems involved,
              your goals, and any timing constraints.
            </p>
            <p className="text-sm text-slate-300">
              Keep confidential project information and access credentials out of your first message.{" "}
              <AppLink to="/privacy-policy" className="underline underline-offset-4 hover:text-white">
                Privacy policy
              </AppLink>
            </p>
            <ContactForm />
          </div>
          <div className="bg-[#101829] border border-white/20 p-6 sm:p-8 space-y-6">
            <h2 className="font-display text-2xl font-semibold">Contact details</h2>
            <a href={`mailto:${FOOTER_DATA.email}`}
              className="flex items-start gap-3 text-sky-200 underline underline-offset-4 hover:text-white">
              <Mail className="mt-0.5 size-5 shrink-0 text-[#7dd3fc]" aria-hidden="true" />
              <span className="break-all">{FOOTER_DATA.email}</span>
            </a>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 mt-0.5 shrink-0 text-[#7dd3fc]" aria-hidden="true" />
              <div className="space-y-2">
                <address className="not-italic">{FOOTER_DATA.address}</address>
                <p className="text-sm text-slate-300">{FOOTER_DATA.officeHours}</p>
                {COMPANY_ASSETS.mapUrl && (
                  <a className="underline underline-offset-4" href={COMPANY_ASSETS.mapUrl}>Open directions</a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
