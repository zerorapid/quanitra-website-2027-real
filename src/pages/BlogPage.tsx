import { navigateTabs } from "../components/tabs";
import { useEffect, useState } from "react";
import { Check, ChevronRight, Link2 } from "lucide-react";
import { BLOG_ARTICLES } from "../data/blogsData";
import { AppLink } from "../context/RouterContext";
import {
  classifyArticleLine,
  filterBlogArticles,
  type BlogFilterTab,
} from "../utils/siteLogic";
import { ResilientImg, SectionTag, SplitCtaLink } from "../components/Primitives";

const FILTER_TABS: BlogFilterTab[] = ["ALL", "FEATURED", "BLOGS", "NEWS", "RESOURCES"];

export function BlogIndexPage() {
  const [activeTab, setActiveTab] = useState<BlogFilterTab>("ALL");
  const filtered = filterBlogArticles(BLOG_ARTICLES, activeTab);

  return (
    <div className="bg-[#060911] text-[#f8fafc] pt-[72px]">
      <section className="py-16 md:py-20 text-center border-b border-white/15">
        <div className="max-w-[960px] mx-auto px-5 md:px-10 space-y-6">
          <SectionTag label="QUANTIRA INSIGHTS" variant="light" />
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[60px] font-semibold leading-[1.04] tracking-[-0.03em]">
            Engineering notes, Oracle playbooks, and enterprise insights
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto">
            Field notes from Quantira architects on Oracle Fusion Cloud transitions, data governance, open-banking systems, and resilient cloud scale.
          </p>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist" onKeyDown={navigateTabs}
            aria-label="Filter articles by category"
            className="pt-6 flex flex-wrap items-center justify-center gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const selected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  id={`blog-tab-${tab}`}
                  aria-controls="blog-panel"
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2.5 font-mono-qt text-xs tracking-wider uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    selected
                      ? "bg-[#0b56b8] text-white font-semibold border border-[#38bdf8]"
                      : "bg-[#101829] text-slate-200 hover:bg-[#172238] border border-white/15"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section id="blog-panel" role="tabpanel" aria-labelledby={`blog-tab-${activeTab}`} tabIndex={0} className="py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((post) => (
              <AppLink
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group bg-[#0b111e] border border-white/15 hover:border-[#38bdf8] transition-colors flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="px-4 py-3 flex items-center gap-2 border-b border-white/15">
                    <span className="px-2 py-0.5 bg-[#0b56b8] text-white font-mono-qt text-[11px] uppercase">
                      {post.category}
                    </span>
                    <span className="px-2 py-0.5 bg-[#172238] text-slate-200 font-mono-qt text-[11px] uppercase">
                      {post.date}
                    </span>
                  </div>
                  <div className="aspect-[16/10] overflow-hidden bg-[#101829]">
                    <ResilientImg
                      src={post.heroImage}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <h2 className="font-display text-xl font-semibold text-white group-hover:text-[#7dd3fc] transition-colors leading-snug">
                      {post.title}
                    </h2>
                    <p className="text-sm text-slate-300 line-clamp-3 leading-relaxed">
                      {post.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-white/15 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 font-mono-qt text-xs tracking-wider uppercase text-[#7dd3fc] group-hover:text-white">
                    <span>KEEP READING</span>
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                  <span className="text-xs text-slate-300 font-mono-qt">{post.readTime}</span>
                </div>
              </AppLink>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function BlogDetailPage({ slug }: { slug: string }) {
  const post = BLOG_ARTICLES.find((b) => b.slug === slug) || BLOG_ARTICLES[0];
  const related = BLOG_ARTICLES.filter((b) => b.slug !== post.slug).slice(0, 3);
  const [copyStatus, setCopyStatus] = useState("");

  useEffect(() => {
    if (!copyStatus) return;
    const timeout = window.setTimeout(() => setCopyStatus(""), 3500);
    return () => window.clearTimeout(timeout);
  }, [copyStatus]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopyStatus("Link copied");
    } catch {
      setCopyStatus("Copy the link from your address bar.");
    }
  };

  return (
    <div className="bg-[#060911] text-[#f8fafc] pt-[72px]">
      <article className="py-16 md:py-24 border-b border-white/15">
        <div className="max-w-[960px] mx-auto px-5 md:px-10 space-y-8">
          <div className="flex flex-wrap items-center gap-3">
            <SectionTag label={post.category} variant="blue" />
            <span className="font-mono-qt text-xs text-slate-300">{post.date}</span>
            <span className="text-slate-500" aria-hidden="true">·</span>
            <span className="font-mono-qt text-xs text-slate-300">{post.readTime}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-semibold leading-[1.08] tracking-[-0.03em] text-white">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-white/15">
            <div className="flex items-center gap-3">
              <ResilientImg
                src={post.authorImage}
                alt={post.author}
                className="w-11 h-11 object-cover border border-white/20"
              />
              <div>
                <p className="text-sm font-semibold text-white">{post.author}</p>
                <p className="font-mono-qt text-[11px] uppercase text-slate-300">
                  {post.authorRole}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#101829] border border-white/20 hover:border-[#38bdf8] text-xs font-mono-qt uppercase text-white cursor-pointer transition-colors"
            >
              {copyStatus === "Link copied" ? <Check className="w-3.5 h-3.5 text-[#7dd3fc]" aria-hidden="true" /> : <Link2 className="w-3.5 h-3.5" aria-hidden="true" />}
              <span>{copyStatus === "Link copied" ? "Link Copied" : "Copy Link"}</span>
            </button>
            <span role="status" className="text-sm text-slate-300">{copyStatus}</span>
          </div>

          <div className="aspect-[16/9] overflow-hidden border border-white/20 bg-[#101829]">
            <ResilientImg
              src={post.heroImage}
              priority
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-4">
            {post.introParagraphs.map((para, i) => (
              <p key={i} className="text-lg sm:text-xl leading-relaxed text-slate-100 font-medium">
                {para}
              </p>
            ))}
          </div>

          <div className="pt-6 border-t border-white/15 space-y-5">
            {post.bodyLines.map((line, idx) => {
              const kind = classifyArticleLine(line);
              if (kind === "heading") {
                return (
                  <h2 key={idx} className="font-display text-2xl sm:text-3xl font-semibold text-white pt-4">
                    {line}
                  </h2>
                );
              }
              if (kind === "quote") {
                return (
                  <blockquote
                    key={idx}
                    className="bg-[#0b56b8] text-white p-6 text-lg italic leading-relaxed"
                  >
                    {line}
                  </blockquote>
                );
              }
              return (
                <p key={idx} className="text-base leading-relaxed text-slate-200">
                  {line}
                </p>
              );
            })}
          </div>

          {post.authorBio && (
            <aside className="border-t border-white/15 pt-7" aria-label="About the author">
              <p className="max-w-prose text-sm leading-relaxed text-slate-300">{post.authorBio}</p>
            </aside>
          )}
        </div>
      </article>

      {/* Other Blogs */}
      <section className="bg-[#f8fafc] text-[#0f172a] py-20">
        <div className="max-w-[1440px] mx-auto px-5 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <h2 className="font-display text-3xl font-semibold">Related insights</h2>
            <SplitCtaLink to="/blog" label="View all insights" size="sm" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((r) => (
              <AppLink
                key={r.slug}
                to={`/blog/${r.slug}`}
                className="group border border-slate-300 p-5 bg-white hover:border-[#0b56b8] space-y-4 transition-colors"
              >
                <div className="aspect-[16/10] overflow-hidden bg-slate-200">
                  <ResilientImg
                    src={r.heroImage}
                    alt={r.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="block font-mono-qt text-[11px] uppercase text-[#0b56b8] font-medium">
                  {r.category} · {r.date}
                </span>
                <h3 className="font-display text-lg font-semibold text-[#0f172a] group-hover:text-[#0b56b8]">
                  {r.title}
                </h3>
              </AppLink>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
