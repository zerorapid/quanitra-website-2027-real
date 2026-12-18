import { renderPageMetadata } from "./siteSeo";
import { CAREER_OPENINGS, isCareerOpen } from "../data/careersData";
import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizePathname,
  resolveRoute,
  filterBlogArticles,
  buildContactEmail,
  validateContactInquiry,
  validateJobApplication,
  classifyArticleLine,
} from "./siteLogic";
import { BLOG_ARTICLES } from "../data/blogsData";

test("normalizePathname trims trailing slashes, query strings, and decodes UTF-8 slugs", () => {
  assert.equal(normalizePathname("/"), "/");
  assert.equal(normalizePathname("/about/"), "/about");
  assert.equal(
    normalizePathname("/case-studies/how-brew-bean-caf%C3%A9-transformed-from-a-hidden-gem-into-a-local-hotspot"),
    "/case-studies/how-brew-bean-café-transformed-from-a-hidden-gem-into-a-local-hotspot",
  );
  assert.equal(normalizePathname("/services/business-planning#pricing"), "/services/business-planning");
});

test("resolveRoute matches all primary routes and subpages including encoded café case study", () => {
  assert.deepEqual(resolveRoute("/"), { view: "home" });
  assert.deepEqual(resolveRoute("/services/business-planning"), {
    view: "service-detail",
    slug: "it-solutions",
  });
  assert.deepEqual(
    resolveRoute("/case-studies/how-brew-bean-caf%C3%A9-transformed-from-a-hidden-gem-into-a-local-hotspot"),
    {
      view: "case-study-detail",
      slug: "how-brew-bean-café-transformed-from-a-hidden-gem-into-a-local-hotspot",
    },
  );
  assert.deepEqual(resolveRoute("/career/market-research-analyst"), {
    view: "career-detail",
    slug: "market-research-analyst",
  });
  assert.deepEqual(
    resolveRoute("/blog/our-consultancy-celebrates-15-years-of-guiding-businesses-to-success"),
    {
      view: "blog-detail",
      slug: "quantira-technologies-new-chapter",
    },
  );

  assert.equal(resolveRoute("/does-not-exist").view, "not-found");
});

test("filterBlogArticles correctly filters ALL, FEATURED, BLOGS, NEWS, RESOURCES", () => {
  assert.deepEqual(filterBlogArticles(BLOG_ARTICLES, "ALL"), BLOG_ARTICLES);
  assert.deepEqual(filterBlogArticles(BLOG_ARTICLES, "FEATURED"), BLOG_ARTICLES.filter((post) => post.featured));
  for (const [filter, category] of [["NEWS", "NEWS"], ["RESOURCES", "RESOURCES"], ["BLOGS", "BLOG"]] as const) {
    assert.deepEqual(filterBlogArticles(BLOG_ARTICLES, filter), BLOG_ARTICLES.filter((post) => post.category === category));
  }
});

test("the former gallery resolves to Our Culture and Reviews is retired", () => {
  assert.deepEqual(resolveRoute("/culture"), { view: "culture" });
  assert.deepEqual(resolveRoute("/gallery"), { view: "culture" });
  assert.equal(resolveRoute("/reviews").view, "not-found");
  const html = renderPageMetadata("/gallery", "https://quantira.example");
  assert.ok(html.includes('rel="canonical" href="https://quantira.example/culture"'));
});

test("metadata uses the canonical service URL and marks missing pages noindex", () => {
  const origin = "https://quantira.example";
  const html = renderPageMetadata("/services/business-setup", origin);
  assert.ok(html.includes('rel="canonical" href="https://quantira.example/services/oracle-erp"'));
  assert.ok(html.includes('property="og:image" content="https://quantira.example/brand/share.png"'));
  assert.ok(html.includes('Oracle ERP &amp; Fusion Cloud Services'));
  const missing = renderPageMetadata("/missing", origin);
  assert.ok(missing.includes('content="noindex, follow"'));
  assert.ok(!missing.includes('rel="canonical"'));
});

test("jobs close after the published application date in Hyderabad", () => {
  const job = CAREER_OPENINGS[0];
  assert.equal(isCareerOpen(job, Date.parse("2026-09-30T18:29:59Z")), true);
  assert.equal(isCareerOpen(job, Date.parse("2026-09-30T18:30:00Z")), false);
});

test("validateContactInquiry rejects invalid input and accepts complete input", () => {
  const empty = validateContactInquiry({
    name: "",
    email: "bad-email",
    serviceType: "",
    message: "",
  });
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.email);
  assert.ok(empty.errors.serviceType);

  const ok = validateContactInquiry({
    name: "Anita Rao",
    email: "anita@company.com",
    serviceType: "Business Planning",
    message: "Looking for Oracle EBS to Fusion Cloud migration roadmap.",
  });
  assert.equal(ok.valid, true);
  assert.deepEqual(ok.errors, {});
});

test("contact email encodes enquiry text without introducing extra headers", () => {
  const form = new FormData();
  form.set("name", " Asha Rao ");
  form.set("email", "asha@example.com");
  form.set("company", "");
  form.set("phone", "2025550148");
  form.set("service", "Data & Analytics");
  form.set("message", "ERP, reporting & integrations?\nThank you.");
  const draft = buildContactEmail("contact@quantiratechnologies.com", form);
  const url = new URL(draft.url);
  assert.equal(url.pathname, "contact@quantiratechnologies.com");
  assert.equal(url.searchParams.get("subject"), "Quantira enquiry — Data & Analytics");
  assert.equal(url.searchParams.get("body"), draft.body);
  assert.match(draft.body, /Name: Asha Rao/);
  assert.ok(!draft.body.includes("Company:"));
  assert.ok(!draft.body.includes("2025550148"));
  assert.deepEqual([...url.searchParams.keys()], ["subject", "body"]);
});

test("validateJobApplication enforces all fields", () => {
  const invalid = validateJobApplication({
    fullName: "A",
    email: "no-at",
    portfolioOrResume: "",
    note: "short",
  });
  assert.equal(invalid.valid, false);

  const valid = validateJobApplication({
    fullName: "Ravi Kumar",
    email: "ravi@example.com",
    portfolioOrResume: "https://linkedin.com/in/ravikumar",
    note: "Excited to contribute to Quantira market analysis.",
  });
  assert.equal(valid.valid, true);
});

test("classifyArticleLine distinguishes headings, quotes, bullets, and prose", () => {
  assert.equal(classifyArticleLine("A look back at our journey"), "heading");
  assert.equal(classifyArticleLine("Phase 1: Market research & audience analysis"), "heading");
  assert.equal(classifyArticleLine("“Our success has always been tied to our clients.”"), "quote");
  assert.equal(classifyArticleLine("• Full business plan"), "bullet");
  assert.equal(
    classifyArticleLine(
      "When we started, the goal was simple: help people cut through the confusion of starting a business.",
    ),
    "paragraph",
  );
});
