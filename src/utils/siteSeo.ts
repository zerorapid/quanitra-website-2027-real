import { COMPANY_ASSETS } from "../data/companyAssets.ts";
import { BLOG_ARTICLES } from "../data/blogsData.ts";
import { CAREER_OPENINGS, isCareerOpen } from "../data/careersData.ts";
import { CASE_STUDIES } from "../data/caseStudiesData.ts";
import { SERVICES } from "../data/servicesData.ts";
import { FOOTER_DATA, SITE_BRAND } from "../data/siteData.ts";
import { canonicalPath } from "./siteLogic.ts";

const BRAND = SITE_BRAND.name;
const officialSocialUrls = FOOTER_DATA.socials.filter(({ placeholder }) => !placeholder).map(({ url }) => url);

interface PageMetadata {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  article?: boolean;
  noIndex?: boolean;
}

const standardPages: Readonly<Record<string, PageMetadata>> = {
  "/": {
    title: "Enterprise IT, Oracle ERP & Software",
    description: "Quantira Technologies helps enterprises modernize Oracle ERP, build custom software, and integrate banking and IT systems from Hyderabad.",
  },
  "/about": { title: "About Us", description: "Meet Quantira Technologies and learn about our Hyderabad team and approach to enterprise technology delivery." },
  "/services": { title: "Enterprise Technology Services", description: "Explore Quantira’s IT, Oracle ERP, software development, digital marketing, banking technology, and data analytics services." },
  "/case-studies": { title: "Client Work & Case Studies", description: "Explore project challenges, delivery work, and client outcomes across Quantira’s published case studies." },
  "/culture": { title: "Our Culture", description: "Explore how Quantira’s Hyderabad team works together and how we aim to support accessibility, mentoring, and our local community." },
  "/blog": { title: "Engineering Insights", description: "Read Quantira’s guides and articles on Oracle Fusion Cloud, enterprise IT, banking integrations, and software delivery." },
  "/career": { title: "Careers", description: "See current career opportunities at Quantira Technologies and find out how to apply for open positions." },
  "/contact": { title: "Contact Us", description: "Contact the Quantira Technologies team in Hyderabad about enterprise IT, Oracle ERP, software, or banking technology." },
  "/privacy-policy": { title: "Privacy Policy", description: "Read Quantira Technologies’ website privacy policy and find our contact details for privacy enquiries." },
  "/terms": { title: "Terms of Use", description: "Read the terms for using the Quantira Technologies website and its public materials." },
};

function asMap(prefix: string, pages: { slug: string; meta: PageMetadata }[]) {
  return Object.fromEntries(pages.map(({ slug, meta }) => [`${prefix}/${slug}`, meta]));
}

const pages: Readonly<Record<string, PageMetadata>> = {
  ...standardPages,
  ...asMap("/services", SERVICES.map((service) => ({
    slug: service.slug,
    meta: {
      title: service.slug === "oracle-erp" ? "Oracle ERP & Fusion Cloud Services" : service.title,
      description: service.summary,
    },
  }))),
  ...asMap("/blog", BLOG_ARTICLES.map((post) => ({
    slug: post.slug,
    meta: { title: post.title.replace(/\.$/, ""), description: post.summary, article: true },
  }))),
  ...asMap("/case-studies", CASE_STUDIES.map((study) => ({
    slug: study.slug,
    meta: { title: `${study.company} Case Study`, description: study.overview, article: true },
  }))),
  ...asMap("/career", CAREER_OPENINGS.map((job) => ({
    slug: job.slug,
    meta: { title: job.roleName, description: job.intro, noIndex: !isCareerOpen(job) },
  }))),
};

const notFound: PageMetadata = { title: "Page not found", description: "This page is unavailable.", noIndex: true };

export const seoPaths = Object.keys(pages);
export const indexablePaths = seoPaths.filter((path) => !pages[path].noIndex);

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!);
}

export function seoUrl(origin: string, path: string) {
  return new URL(encodeURI(path), origin).href;
}

export function renderPageMetadata(path: string, origin: string, staging = false) {
  const canonical = canonicalPath(path);
  const known = Object.hasOwn(pages, canonical);
  const page = known ? pages[canonical] : notFound;
  const title = `${page.title} | ${BRAND}`;
  const description = page.description;
  const canonicalUrl = origin && known ? seoUrl(origin, canonical) : "";
  const shareImage = page.image || COMPANY_ASSETS.shareImage;
  const image = origin ? seoUrl(origin, shareImage) : shareImage;
  const imageAlt = page.imageAlt || COMPANY_ASSETS.shareImageAlt;
  const meta = (key: string, content: string, property = false) =>
    `<meta data-site-seo ${property ? "property" : "name"}="${key}" content="${escapeHtml(content)}">`;
  const tags = [
    `<title data-site-seo>${escapeHtml(title)}</title>`,
    meta("description", description),
    meta("og:title", title, true),
    meta("og:description", description, true),
    meta("og:type", page.article ? "article" : "website", true),
    meta("og:site_name", BRAND, true),
    meta("og:image", image, true),
    meta("og:image:alt", imageAlt, true),
    meta("twitter:card", "summary_large_image"),
    meta("twitter:title", title),
    meta("twitter:description", description),
    meta("twitter:image", image),
    meta("twitter:image:alt", imageAlt),
  ];

  if (canonicalUrl) {
    tags.push(`<link data-site-seo rel="canonical" href="${escapeHtml(canonicalUrl)}">`);
    tags.push(meta("og:url", canonicalUrl, true));
  }
  if (staging || page.noIndex) tags.push(meta("robots", "noindex, follow"));

  if (canonicalUrl && !page.noIndex) {
    const parent = canonical.split("/")[1];
    const schema = canonical === "/"
      ? {
          "@context": "https://schema.org", "@type": "Organization", name: BRAND,
          url: canonicalUrl, logo: seoUrl(origin, SITE_BRAND.logo),
          ...(officialSocialUrls.length > 0 && { sameAs: officialSocialUrls }),
        }
      : parent && canonical !== `/${parent}`
        ? {
            "@context": "https://schema.org", "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: seoUrl(origin, "/") },
              { "@type": "ListItem", position: 2, name: pages[`/${parent}`].title, item: seoUrl(origin, `/${parent}`) },
              { "@type": "ListItem", position: 3, name: page.title, item: canonicalUrl },
            ],
          }
        : null;
    if (schema) tags.push(`<script data-site-seo type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>`);
  }
  return tags.join("\n    ");
}
