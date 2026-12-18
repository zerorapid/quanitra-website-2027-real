import { COMPANY_ASSETS } from "../data/companyAssets";
import { FOOTER_DATA, SITE_BRAND } from "../data/siteData";
import { AppLink, useRouter } from "../context/RouterContext";

const textLink = "underline-offset-4 transition-colors hover:text-[#7dd3fc] hover:underline";

export function Footer() {
  const { pathname } = useRouter();

  return (
    <footer className="border-t border-white/15 bg-[#060911] text-slate-200">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid gap-6 py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] md:gap-10 md:py-9 lg:gap-16">
          <div className="min-w-0 space-y-4">
            <AppLink to="/" className="inline-flex" aria-label="Quantira Technologies home">
              <img src={SITE_BRAND.logoOnDark} alt="" className="h-10 w-auto" />
            </AppLink>

            {pathname !== "/contact" && (
              <address className="max-w-xs space-y-1 text-sm leading-relaxed not-italic">
                <a href={`mailto:${FOOTER_DATA.email}`} className={`block break-words text-white ${textLink}`}>
                  {FOOTER_DATA.email}
                </a>
                <p>{FOOTER_DATA.address}</p>
              </address>
            )}

            <ul aria-label="Quantira social profiles" className="flex flex-wrap gap-1.5">
              {FOOTER_DATA.socials.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.placeholder ? `${item.label} homepage` : `Quantira on ${item.label}`}
                    title={item.placeholder ? `${item.label} homepage` : item.label}
                    className="grid size-10 place-items-center border border-white/20 bg-[#101829] transition-colors hover:border-[#7dd3fc] hover:bg-[#17437a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7dd3fc]"
                  >
                    <img src={item.icon} alt="" width="20" height="20" loading="lazy" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t border-white/15 pt-5 md:gap-8 md:border-t-0 md:pt-0">
            <nav aria-labelledby="footer-pages">
              <h2 id="footer-pages" className="mb-2 font-display text-sm font-semibold text-white">Pages</h2>
              <ul>
                {FOOTER_DATA.pageLinks.map((item) => (
                  <li key={item.path}>
                    <AppLink to={item.path} className={`block py-1.5 text-sm ${textLink}`}>{item.label}</AppLink>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-labelledby="footer-services">
              <h2 id="footer-services" className="mb-2 font-display text-sm font-semibold text-white">Services</h2>
              <ul>
                {FOOTER_DATA.serviceLinks.map((item) => (
                  <li key={item.path}>
                    <AppLink to={item.path} className={`block py-1.5 text-sm ${textLink}`}>{item.label}</AppLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/15 py-3 pr-12 text-xs text-slate-300">
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <span>{FOOTER_DATA.copyright}</span>
            {COMPANY_ASSETS.corporateIdentityNumber && <span>CIN {COMPANY_ASSETS.corporateIdentityNumber}</span>}
            {COMPANY_ASSETS.grievanceContactName && <span>Queries and grievances: {COMPANY_ASSETS.grievanceContactName}</span>}
          </div>
          <div className="flex flex-wrap gap-x-4">
            <AppLink to="/privacy-policy" className={`py-1 ${textLink}`}>Privacy Policy</AppLink>
            <AppLink to="/terms" className={`py-1 ${textLink}`}>Terms</AppLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
