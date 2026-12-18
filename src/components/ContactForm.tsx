import { useEffect, useRef, useState, type FormEvent } from "react";
import { Mail } from "lucide-react";
import { SERVICES } from "../data/servicesData";
import { FOOTER_DATA } from "../data/siteData";
import { buildContactEmail } from "../utils/siteLogic";

const fieldClass = "w-full border border-slate-500 bg-[#060911] px-3 py-2.5 text-white";

export function ContactForm() {
  const [draft, setDraft] = useState<ReturnType<typeof buildContactEmail> | null>(null);
  const openDraft = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (draft) openDraft.current?.focus();
  }, [draft]);

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    for (const name of ["name", "message"] as const) {
      const field = form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement;
      if (!field.value.trim()) {
        field.setCustomValidity(name === "name" ? "Enter your name." : "Enter a message.");
        field.reportValidity();
        return;
      }
    }
    setDraft(buildContactEmail(FOOTER_DATA.email, new FormData(form)));
  }

  return (
    <section className="bg-[#101829] border border-white/20 p-6 sm:p-8 space-y-5" aria-labelledby="contact-form-heading">
      <h2 id="contact-form-heading" className="font-display text-2xl font-semibold">Project enquiry</h2>
      <p className="text-sm text-slate-300">
        Fill in your details to prepare an email. You’ll send it from your email app.
      </p>
      <form
        action={`mailto:${FOOTER_DATA.email}`}
        method="post"
        encType="text/plain"
        onSubmit={prepareEmail}
        onChange={(event) => {
          if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
            event.target.setCustomValidity("");
          }
          setDraft(null);
        }}
        className="space-y-4"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block space-y-1.5">
            <span className="block text-sm font-medium">Full name <span aria-hidden="true">*</span></span>
            <input name="name" autoComplete="name" maxLength={100} required className={fieldClass} />
          </label>
          <label className="block space-y-1.5">
            <span className="block text-sm font-medium">Email <span aria-hidden="true">*</span></span>
            <input name="email" type="email" autoComplete="email" maxLength={160} required className={fieldClass} />
          </label>
          <label className="block space-y-1.5 sm:col-span-2">
            <span className="block text-sm font-medium">Company <span className="text-slate-300">(optional)</span></span>
            <input name="company" autoComplete="organization" maxLength={120} className={fieldClass} />
          </label>
        </div>
        <label className="block space-y-1.5">
          <span className="block text-sm font-medium">Service of interest</span>
          <select name="service" className={fieldClass}>
            <option>General enquiry</option>
            {SERVICES.map((service) => <option key={service.slug}>{service.title}</option>)}
          </select>
        </label>
        <label className="block space-y-1.5">
          <span className="block text-sm font-medium">Project details <span aria-hidden="true">*</span></span>
          <textarea name="message" required rows={5} className={fieldClass} />
        </label>
        <button type="submit" className="inline-flex items-center gap-2 bg-[#0b56b8] hover:bg-[#084392] px-4 py-3 font-semibold">
          Prepare email
        </button>
      </form>
      {draft && (
        <div className="border-t border-white/20 pt-5 space-y-4">
          <div role="status" className="text-sm text-slate-200">Your draft is ready.</div>
          <a ref={openDraft} href={draft.url} className="inline-flex items-center gap-2 bg-[#0b56b8] hover:bg-[#084392] px-4 py-3 font-semibold">
            <Mail className="w-4 h-4" aria-hidden="true" />
            Open email draft
          </a>
          <label className="block space-y-1.5">
            <span className="block text-sm text-slate-300">
              If your email app doesn’t open, copy this message and send it to {FOOTER_DATA.email}.
            </span>
            <textarea rows={5} readOnly value={draft.body} className={fieldClass} />
          </label>
        </div>
      )}
    </section>
  );
}
