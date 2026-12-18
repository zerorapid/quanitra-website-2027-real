import { useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SITE_BRAND } from "../data/siteData";
import { AppLink, useRouter } from "../context/RouterContext";
import { SplitCtaLink } from "./Primitives";

export function Navbar() {
  const { pathname } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !mobileOpen) return;
        event.stopPropagation();
        setMobileOpen(false);
        toggle.current?.focus();
      }}
      className="fixed top-0 left-0 right-0 z-40 h-[72px] bg-[#060911]/90 backdrop-blur-md border-b border-white/15">
      <div className="max-w-[1440px] mx-auto h-full px-5 lg:px-8 flex items-center justify-between gap-4">
        <div className="flex items-center h-full gap-6 lg:gap-8">
          <AppLink
            to="/"
            aria-label="Quantira Technologies Home"
            className="inline-flex items-center shrink-0"
            onClick={() => setMobileOpen(false)}
          >
            <img
              src={SITE_BRAND.logoOnDark}
              alt={SITE_BRAND.name}
              referrerPolicy="no-referrer"
              className="h-10 w-auto object-contain"
            />
          </AppLink>

          <nav
            aria-label="Main navigation"
            className="hidden xl:flex items-stretch h-full border-l border-white/10"
          >
            {NAV_LINKS.map((link) => {
              const active =
                pathname === link.path ||
                (link.path !== "/" && pathname.startsWith(link.path + "/"));
              return (
                <AppLink
                  key={link.path}
                  to={link.path}
                  aria-current={active ? "page" : undefined}
                  className={`relative inline-flex items-center px-3.5 xl:px-5 text-[14px] xl:text-[15px] font-normal border-r border-white/10 transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? "bg-[#101829] text-white font-medium"
                      : "text-slate-200 hover:text-white hover:bg-white/[0.06]"
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <span
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-[#38bdf8]"
                      aria-hidden="true"
                    />
                  )}
                </AppLink>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:block">
            <SplitCtaLink to="/contact" label="Talk To Us" size="sm" onClick={() => setMobileOpen(false)} />
          </div>
          <button
            type="button"
            ref={toggle}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls={mobileOpen ? "mobile-nav-drawer" : undefined}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 border border-white/25 bg-[#101829] text-white hover:bg-[#0b56b8] cursor-pointer transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="xl:hidden fixed inset-x-0 top-[72px] h-[calc(100dvh-72px)] z-50 bg-[#060911] border-t border-white/15 px-5 py-6 flex flex-col gap-6 overflow-y-auto"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active =
                pathname === link.path ||
                (link.path !== "/" && pathname.startsWith(link.path + "/"));
              return (
                <AppLink
                  key={link.path}
                  to={link.path}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-3.5 text-base border-b border-white/10 transition-colors ${
                    active ? "text-[#7dd3fc] font-semibold bg-[#101829]" : "text-slate-100"
                  }`}
                >
                  {link.label}
                </AppLink>
              );
            })}
          </div>
          <div className="pb-6 sm:hidden">
            <SplitCtaLink
              to="/contact"
              label="Talk To Us"
              size="sm"
              onClick={() => setMobileOpen(false)}
              className="w-full justify-between"
            />
          </div>
        </nav>
      )}
    </header>
  );
}
