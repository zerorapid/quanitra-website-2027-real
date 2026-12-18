import { SERVICES } from "../data/servicesData.ts";
import { CASE_STUDIES } from "../data/caseStudiesData.ts";
import { CAREER_OPENINGS } from "../data/careersData.ts";
import { BLOG_ARTICLES } from "../data/blogsData.ts";
import type { BlogArticle } from "../data/blogsData.ts";

export type BlogFilterTab = "ALL" | "FEATURED" | "BLOGS" | "NEWS" | "RESOURCES";

export type MatchedRoute =
  | { view: "home" }
  | { view: "about" }
  | { view: "services" }
  | { view: "service-detail"; slug: string }
  | { view: "case-studies" }
  | { view: "case-study-detail"; slug: string }
  | { view: "culture" }
  | { view: "blog" }
  | { view: "blog-detail"; slug: string }
  | { view: "career" }
  | { view: "career-detail"; slug: string }
  | { view: "contact" }
  | { view: "privacy-policy" }
  | { view: "terms" }
  | { view: "not-found"; pathname: string };

const VALID_SERVICE_SLUGS = new Set(SERVICES.map(({ slug }) => slug));
const VALID_CASE_STUDY_SLUGS = new Set(CASE_STUDIES.map(({ slug }) => slug));
const VALID_CAREER_SLUGS = new Set(CAREER_OPENINGS.map(({ slug }) => slug));
const VALID_BLOG_SLUGS = new Set(BLOG_ARTICLES.map(({ slug }) => slug));

export const LEGACY_REDIRECTS: Readonly<Record<string, string>> = {
  "/gallery": "/culture",
  "/services/business-planning": "/services/it-solutions",
  "/services/business-setup": "/services/oracle-erp",
  "/services/market-research": "/services/software-development",
  "/services/branding-marketing": "/services/digital-marketing",
  "/services/financial-guidance": "/services/banking-fintech",
  "/services/ongoing-support": "/services/data-analytics",
  "/blog/our-consultancy-celebrates-15-years-of-guiding-businesses-to-success": "/blog/quantira-technologies-new-chapter",
  "/blog/a-simple-step-by-step-guide-to-starting-your-business-the-right-way": "/blog/oracle-ebs-to-fusion-cloud",
  "/blog/small-businesses-in-2025-resilience-tech-trends-and-digital-growth": "/blog/enterprise-it-resilience-2026",
  "/blog/how-small-businesses-are-adapting-to-2025-trends": "/blog/open-banking-apis-real-time-commerce",
  "/blog/we-ve-expanded-our-consultancy-services-to-support-businesses-worldwide": "/blog/quantira-india-uae-delivery",
  "/blog/how-to-create-a-business-plan-that-actually-works-in-2025": "/blog/written-first-architecture-blueprint",
  "/blog/the-ultimate-startup-checklist-for-new-entrepreneurs": "/blog/cloud-readiness-cutover-checklist",
  "/blog/5-free-tools-every-new-entrepreneur-should-bookmark-today": "/blog/engineering-analytics-practices",
  "/blog/5-common-mistakes-new-entrepreneurs-make-(and-how-to-avoid-them)": "/blog/enterprise-modernization-mistakes",
  "/blog/how-to-turn-your-business-idea-into-reality-(without-losing-your-mind)": "/blog/scaling-offshore-delivery-teams",
  "/blog/the-simple-guide-to-validating-your-business-idea-before-you-launch": "/blog",
  "/blog/how-to-turn-a-business-idea-into-reality-without-feeling-overwhelmed": "/blog"
};

export function canonicalPath(path: string) {
  const normalized = normalizePathname(path);
  return Object.hasOwn(LEGACY_REDIRECTS, normalized) ? LEGACY_REDIRECTS[normalized] : normalized;
}

export function normalizePathname(rawPath: string): string {
  const withoutQuery = rawPath.split("?")[0].split("#")[0];
  let decoded = withoutQuery;
  try {
    decoded = decodeURIComponent(withoutQuery);
  } catch {
    decoded = withoutQuery;
  }
  const clean = decoded.replace(/\/+$/, "");
  return clean === "" ? "/" : clean;
}

export function resolveRoute(rawPath: string): MatchedRoute {
  const path = canonicalPath(rawPath);

  if (path === "/") return { view: "home" };
  if (path === "/about") return { view: "about" };
  if (path === "/services") return { view: "services" };
  if (path === "/case-studies") return { view: "case-studies" };
  if (path === "/culture") return { view: "culture" };
  if (path === "/blog") return { view: "blog" };
  if (path === "/career") return { view: "career" };
  if (path === "/contact") return { view: "contact" };
  if (path === "/privacy-policy") return { view: "privacy-policy" };
  if (path === "/terms") return { view: "terms" };

  if (path.startsWith("/services/")) {
    const slug = path.slice("/services/".length);
    if (VALID_SERVICE_SLUGS.has(slug)) {
      return { view: "service-detail", slug };
    }
  }

  if (path.startsWith("/case-studies/")) {
    const slug = path.slice("/case-studies/".length);
    if (VALID_CASE_STUDY_SLUGS.has(slug)) {
      return { view: "case-study-detail", slug };
    }
  }

  if (path.startsWith("/career/")) {
    const slug = path.slice("/career/".length);
    if (VALID_CAREER_SLUGS.has(slug)) {
      return { view: "career-detail", slug };
    }
  }

  if (path.startsWith("/blog/")) {
    const slug = path.slice("/blog/".length);
    if (VALID_BLOG_SLUGS.has(slug)) {
      return { view: "blog-detail", slug };
    }
  }

  return { view: "not-found", pathname: path };
}

export function filterBlogArticles(articles: BlogArticle[], tab: BlogFilterTab): BlogArticle[] {
  switch (tab) {
    case "ALL":
      return articles;
    case "FEATURED":
      return articles.filter((a) => a.featured);
    case "BLOGS":
      return articles.filter((a) => a.category === "BLOG");
    case "NEWS":
      return articles.filter((a) => a.category === "NEWS");
    case "RESOURCES":
      return articles.filter((a) => a.category === "RESOURCES");
  }
}


export interface ContactFormInput {
  name: string;
  email: string;
  serviceType: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactInquiry(input: ContactFormInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }
  if (!EMAIL_RE.test(input.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!input.serviceType.trim()) {
    errors.serviceType = "Please select a service type.";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export function buildContactEmail(recipient: string, details: FormData) {
  const text = (name: string) => String(details.get(name) ?? "").trim();
  const service = text("service") || "General enquiry";
  const company = text("company");

  const body = [
    `Name: ${text("name")}`,
    `Email: ${text("email")}`,
    ...(company ? [`Company: ${company}`] : []),
    `Service: ${service}`,
    "",
    text("message"),
  ].join("\r\n");

  return {
    body,
    url: `mailto:${recipient}?subject=${encodeURIComponent(`Quantira enquiry — ${service}`)}&body=${encodeURIComponent(body)}`,
  };
}

export interface JobApplicationInput {
  fullName: string;
  email: string;
  portfolioOrResume: string;
  note: string;
}

export function validateJobApplication(input: JobApplicationInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = "Please enter your name.";
  }
  if (!EMAIL_RE.test(input.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!input.portfolioOrResume.trim()) {
    errors.portfolioOrResume = "Please provide your LinkedIn, portfolio URL, or resume link.";
  }
  if (!input.note.trim() || input.note.trim().length < 10) {
    errors.note = "Please write a brief note (at least 10 characters).";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}

export type ArticleLineKind = "heading" | "quote" | "bullet" | "paragraph";

export function classifyArticleLine(line: string): ArticleLineKind {
  const trimmed = line.trim();
  if (
    (trimmed.startsWith("“") && trimmed.endsWith("”")) ||
    (trimmed.startsWith("\"") && trimmed.endsWith("\"") && trimmed.length > 20)
  ) {
    return "quote";
  }
  if (trimmed.startsWith("•")) {
    return "bullet";
  }
  const endsWithPunctuation = /[.!?…)]$/.test(trimmed);
  if (!endsWithPunctuation && trimmed.length <= 72) {
    return "heading";
  }
  if (/^(Phase \d+|Step \d+|\d+\.\s)/.test(trimmed) && trimmed.length <= 78) {
    return "heading";
  }
  return "paragraph";
}
