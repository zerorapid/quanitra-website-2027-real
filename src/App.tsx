import { renderPageMetadata } from "./utils/siteSeo";
import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { RouterProvider, useRouter } from "./context/RouterContext";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { QuickContactWidget, SplitCtaLink } from "./components/Primitives";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { ServicesIndexPage, ServiceDetailPage } from "./pages/ServicesPage";
import { CaseStudiesIndexPage, CaseStudyDetailPage } from "./pages/CaseStudiesPage";
import { CulturePage } from "./pages/CulturePage";
import { BlogIndexPage, BlogDetailPage } from "./pages/BlogPage";
import { CareerIndexPage, CareerDetailPage } from "./pages/CareerPage";
import { ContactPage } from "./pages/ContactPage";
import { LegalPage } from "./pages/LegalPage";

function RouteView() {
  const { route, pathname } = useRouter();

  useEffect(() => {
    const template = document.createElement("template");
    const origin = import.meta.env.VITE_SITE_ORIGIN as string;
    template.innerHTML = renderPageMetadata(pathname, origin, import.meta.env.DEV || !origin);
    document.head.querySelectorAll("[data-site-seo]").forEach((tag) => tag.remove());
    document.head.append(template.content);
  }, [pathname]);

  switch (route.view) {
    case "home":
      return <HomePage />;
    case "about":
      return <AboutPage />;
    case "services":
      return <ServicesIndexPage />;
    case "service-detail":
      return <ServiceDetailPage slug={route.slug} />;
    case "case-studies":
      return <CaseStudiesIndexPage />;
    case "case-study-detail":
      return <CaseStudyDetailPage slug={route.slug} />;
    case "culture":
      return <CulturePage />;
    case "blog":
      return <BlogIndexPage />;
    case "blog-detail":
      return <BlogDetailPage slug={route.slug} />;
    case "career":
      return <CareerIndexPage />;
    case "career-detail":
      return <CareerDetailPage slug={route.slug} />;
    case "contact":
      return <ContactPage />;
    case "privacy-policy":
      return <LegalPage type="privacy" />;
    case "terms":
      return <LegalPage type="terms" />;
    case "not-found":
      return (
        <div className="min-h-[70vh] bg-[#060911] text-[#f8fafc] pt-[120px] px-6 flex flex-col items-center justify-center text-center space-y-6">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold">Page not found</h1>
          <p className="text-slate-300 max-w-md">
            This page may have moved or the address may have changed.
          </p>
          <SplitCtaLink to="/" label="Return Home" />
        </div>
      );
  }
}

export default function App({ initialPathname }: { initialPathname?: string }) {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider initialPathname={initialPathname}>
        <div className="min-h-screen flex flex-col bg-[#060911] text-[#f8fafc] overflow-x-clip">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:bg-[#0b56b8] focus:text-white focus:font-display focus:text-sm focus:font-medium focus:border focus:border-white"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
            <RouteView />
          </main>
          <Footer />
          <QuickContactWidget />
        </div>
      </RouterProvider>
    </MotionConfig>
  );
}
