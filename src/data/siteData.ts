export interface NavLinkItem {
  label: string;
  path: string;
}

export interface ProcessStepItem {
  step: number;
  phaseCode: string;
  duration: string;
  title: string;
  description: string;
  deliverable: string;
  checklist: string[];
}

export interface StrengthCardItem {
  tag: string;
  value: string;
  headline: string;
  bullets: string[];
}

export interface IndustryItem {
  name: string;
  iconPath: string;
}

export const SITE_BRAND = {
  name: "Quantira Technologies",
  logo: "/brand/quantira-logo.svg",
  logoOnDark: "/brand/quantira-logo-on-dark.svg",
  footerArrowSvg: "/assets/shapes/sg-data.svg",
};

export const NAV_LINKS: NavLinkItem[] = [
  { label: "About Us", path: "/about" },
  { label: "What We Do", path: "/services" },
  { label: "Client Work", path: "/case-studies" },
  { label: "Our Culture", path: "/culture" },
  { label: "Insights", path: "/blog" },
  { label: "Careers", path: "/career" },
];

export const HERO_DATA = {
  // Replace with approved staff headshots.
  avatars: [
    { src: "/media/ZkiwQ7gI354kBLQoeXTAO6iM0A.png", alt: "Enterprise architect at workstation" },
    { src: "/media/uQF5ekCoEA30GV8TQG2yVbJ8U.png", alt: "Cloud transformation strategist" },
    { src: "/media/5d1uyyW91ar4DrznQp2jFTppgo.png", alt: "Principal systems engineer" },
    { src: "/media/0leBwkxWJ78OiXATrvQyM0Fqh4M.png", alt: "Banking & fintech lead" },
    { src: "/media/LT2xlCq5cLzoqGaZWGXaPaWzz50.png", alt: "Digital product architect" },
  ],
  headlineLine1: "Enterprise IT,",
  headlineLine2: "Oracle ERP and",
  headlineLine3: "software delivery.",
  ctaLabel: "Explore Our Services",
  ctaPath: "/services",
  subtext:
    "Quantira Technologies helps enterprises modernize Oracle ERP, build software, integrate banking systems, and run reliable IT operations.",
};

export const HOME_ABOUT = {
  tag: "ABOUT OUR COMPANY",
  headlinePrefix: "We’re Quantira ",
  headlineHighlight: "Technologies.",
  headlineSuffix: "Engineered around your business.",
  leadCopy:
    "Based in Hyderabad, Quantira brings enterprise IT, payments integration, software development, data analytics, and managed support together.",
  bodyCopy:
    "Every engagement starts with written-first architecture before a line of code ships. From legacy modernization to reporting and workflow automation, we build systems teams trust in production.",
  ctaLabel: "More about us",
  ctaPath: "/about",
  pillars: [
    {
      title: "Our Vision",
      icon: "/assets/pixel/vision.svg",
      description: "A world where dependable technology removes operational friction and accelerates every ambitious enterprise.",
    },
    {
      title: "Our Mission",
      icon: "/assets/pixel/mission.svg",
      description: "Turn complex enterprise infrastructure and data into resilient systems that are effortless to operate.",
    },
    {
      title: "Our Approach",
      icon: "/assets/pixel/approach.svg",
      description: "Architect before building. Ship with senior ownership. Support with 24/7 operational accountability.",
    },
  ],
};

export const HOME_EXPERIENCE = {
  tag: "PROVEN IMPACT AT SCALE",
  ctaLabel: "Read Case Studies",
  ctaPath: "/case-studies",
  metrics: [
    { value: "$2.8M", label: "First-year digital revenue unlocked from zero baseline" },
    { value: "120K", label: "Organic social community scaled within 10 months" },
    { value: "$10M+", label: "Commercial product revenue scaled in 24 months" },
    { value: "200,000+", label: "Connected hardware & retail units delivered globally" },
    { value: "$20M", label: "Growth capital structured and closed within 8 months" },
    { value: "300%", label: "Surge in qualified enterprise & buyer pipeline" },
  ],
  clientLogos: [
    { src: "/media/NYFi6BJhDGFdRQVkmjHXWbrb8o.svg", alt: "Enterprise partner mark" },
    { src: "/media/gPz3sTLC1mglWlnyuyjjZmHO0.svg", alt: "Technology partner mark" },
    { src: "/media/6GA3HE1cMzTDySM8EcgCVsBreVU.svg", alt: "Financial partner mark" },
    { src: "/media/z9LpkMxEAhAZUReskTlqLmORPM.svg", alt: "Cloud partner mark" },
    { src: "/media/hruCx37weWC7aPTzYTk2T7jUMbw.svg", alt: "Digital partner mark" },
    { src: "/media/2QvxLDVSYsdK8rVitNkHw4qL3eE.svg", alt: "Growth partner mark" },
  ],
};

// Phosphor Fill paths (viewBox 0 0 256 256) extracted verbatim from live DOM
export const HOME_INDUSTRIES: IndustryItem[] = [
  {
    name: "Banking & Financial Services",
    iconPath:
      "M228,200a28,28,0,0,1-54.83,8H72a48,48,0,0,1,0-96h96a24,24,0,0,0,0-48H72a8,8,0,0,1,0-16h96a40,40,0,0,1,0,80H72a32,32,0,0,0,0,64H173.17A28,28,0,0,1,228,200Z",
  },
  {
    name: "Fintech & Payments",
    iconPath:
      "M101.85,191.14C97.34,201,82.29,224,40,224a8,8,0,0,1-8-8c0-42.29,23-57.34,32.86-61.85a8,8,0,0,1,6.64,14.56c-6.43,2.93-20.62,12.36-23.12,38.91,26.55-2.5,36-16.69,38.91-23.12a8,8,0,1,1,14.56,6.64Zm122-144a16,16,0,0,0-15-15c-12.58-.75-44.73.4-71.4,27.07h0L88,108.7A8,8,0,0,1,76.67,97.39l26.56-26.57A4,4,0,0,0,100.41,64H74.35A15.9,15.9,0,0,0,63,68.68L28.7,103a16,16,0,0,0,9.07,27.16l38.47,5.37,44.21,44.21,5.37,38.49a15.94,15.94,0,0,0,10.78,12.92,16.11,16.11,0,0,0,5.1.83A15.91,15.91,0,0,0,153,227.3L187.32,193A16,16,0,0,0,192,181.65V155.59a4,4,0,0,0-6.83-2.82l-26.57,26.56a8,8,0,0,1-11.71-.42,8.2,8.2,0,0,1,.6-11.1l49.27-49.27h0C223.45,91.86,224.6,59.71,223.85,47.12Z",
  },
  {
    name: "Manufacturing & Industrial",
    iconPath:
      "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM92,96a12,12,0,1,1-12,12A12,12,0,0,1,92,96Zm82.92,60c-10.29,17.79-27.39,28-46.92,28s-36.63-10.2-46.92-28a8,8,0,1,1,13.84-8c7.47,12.91,19.21,20,33.08,20s25.61-7.1,33.08-20a8,8,0,1,1,13.84,8ZM164,120a12,12,0,1,1,12-12A12,12,0,0,1,164,120Z",
  },
  {
    name: "Technology & SaaS",
    iconPath:
      "M152,224a8,8,0,0,1-8,8H112a8,8,0,0,1,0-16h32A8,8,0,0,1,152,224Zm71.62-68.17-12.36,55.63a16,16,0,0,1-25.51,9.11L158.51,200h-61L70.25,220.57a16,16,0,0,1-25.51-9.11L32.38,155.83a16.09,16.09,0,0,1,3.32-13.71l28.56-34.26a123.07,123.07,0,0,1,8.57-36.67c12.9-32.34,36-52.63,45.37-59.85a16,16,0,0,1,19.6,0c9.34,7.22,32.47,27.51,45.37,59.85a123.07,123.07,0,0,1,8.57,36.67l28.56,34.26A16.09,16.09,0,0,1,223.62,155.83Zm-139.23,34Q68.28,160.5,64.83,132.16L48,152.36,60.36,208l.18-.13ZM140,100a12,12,0,1,0-12,12A12,12,0,0,0,140,100Zm68,52.36-16.83-20.2q-3.42,28.28-19.56,57.69l23.85,18,.18.13Z",
  },
  {
    name: "Energy & Utilities",
    iconPath:
      "M205.41,159.07a60.9,60.9,0,0,1-31.83,8.86,71.71,71.71,0,0,1-27.36-5.66A55.55,55.55,0,0,0,136,194.51V224a8,8,0,0,1-8.53,8,8.18,8.18,0,0,1-7.47-8.25V211.31L81.38,172.69A52.5,52.5,0,0,1,63.44,176a45.82,45.82,0,0,1-23.92-6.67C17.73,156.09,6,125.62,8.27,87.79a8,8,0,0,1,7.52-7.52c37.83-2.23,68.3,9.46,81.5,31.25A46,46,0,0,1,103.74,140a4,4,0,0,1-6.89,2.43l-19.2-20.1a8,8,0,0,0-11.31,11.31l53.88,55.25c.06-.78.13-1.56.21-2.33a68.56,68.56,0,0,1,18.64-39.46l50.59-53.46a8,8,0,0,0-11.31-11.32l-49,51.82a4,4,0,0,1-6.78-1.74c-4.74-17.48-2.65-34.88,6.4-49.82,17.86-29.48,59.42-45.26,111.18-42.22a8,8,0,0,1,7.52,7.52C250.67,99.65,234.89,141.21,205.41,159.07Z",
  },
  {
    name: "Logistics & Supply Chain",
    iconPath:
      "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM128,160a48.05,48.05,0,0,1-48-48,8,8,0,0,1,16,0,32,32,0,0,0,64,0,8,8,0,0,1,16,0A48.05,48.05,0,0,1,128,160ZM40,72V56H216V72Z",
  },
  {
    name: "Real Estate & Construction",
    iconPath:
      "M232,208h-8V136c0-.05,0-.09,0-.14s0-.29,0-.43,0-.28,0-.41a.76.76,0,0,0,0-.15l-15-105.13A16.08,16.08,0,0,0,193.06,16H174.94A16.08,16.08,0,0,0,159.1,29.74l-11.56,80.91L108.8,81.6A8,8,0,0,0,96,88v32L44.8,81.6A8,8,0,0,0,32,88V208H24a8,8,0,0,0,0,16H232a8,8,0,0,0,0-16ZM108,184H80a8,8,0,0,1,0-16h28a8,8,0,0,1,0,16Zm68,0H148a8,8,0,0,1,0-16h28a8,8,0,0,1,0,16Zm-5.33-56-8.53-6.4L174.94,32h18.12l13.72,96Z",
  },
  {
    name: "Retail & E-commerce",
    iconPath:
      "M232,224H208V32h8a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16h8V224H24a8,8,0,0,0,0,16H232a8,8,0,0,0,0-16ZM88,56h24a8,8,0,0,1,0,16H88a8,8,0,0,1,0-16Zm0,40h24a8,8,0,0,1,0,16H88a8,8,0,0,1,0-16Zm-8,48a8,8,0,0,1,8-8h24a8,8,0,0,1,0,16H88A8,8,0,0,1,80,144Zm72,80H104V184h48Zm16-72H144a8,8,0,0,1,0-16h24a8,8,0,0,1,0,16Zm0-40H144a8,8,0,0,1,0-16h24a8,8,0,0,1,0,16Zm0-40H144a8,8,0,0,1,0-16h24a8,8,0,0,1,0,16Z",
  },
  {
    name: "Healthcare & Life Sciences",
    iconPath:
      "M176,207.24a119,119,0,0,0,16-7.73V240a8,8,0,0,1-16,0Zm11.76-88.43-56-29.87a8,8,0,0,0-7.52,14.12L171,128l17-9.06Zm64-29.87-120-64a8,8,0,0,0-7.52,0l-120,64a8,8,0,0,0,0,14.12L32,117.87v48.42a15.91,15.91,0,0,0,4.06,10.65C49.16,191.53,78.51,216,128,216a130,130,0,0,0,48-8.76V130.67L171,128l-43,22.93L43.83,106l0,0L25,96,128,41.07,231,96l-18.78,10-.06,0L188,118.94a8,8,0,0,1,4,6.93v73.64a115.63,115.63,0,0,0,27.94-22.57A15.91,15.91,0,0,0,224,166.29V117.87l27.76-14.81a8,8,0,0,0,0-14.12Z",
  },
  {
    name: "Education & EdTech",
    iconPath:
      "M104,104h48v48H104Zm136,48a8,8,0,0,1-8,8H216v40a16,16,0,0,1-16,16H160v16a8,8,0,0,1-16,0V216H112v16a8,8,0,0,1-16,0V216H56a16,16,0,0,1-16-16V160H24a8,8,0,0,1,0-16H40V112H24a8,8,0,0,1,0-16H40V56A16,16,0,0,1,56,40H96V24a8,8,0,0,1,16,0V40h32V24a8,8,0,0,1,16,0V40h40a16,16,0,0,1,16,16V96h16a8,8,0,0,1,0,16H216v32h16A8,8,0,0,1,240,152ZM168,96a8,8,0,0,0-8-8H96a8,8,0,0,0-8,8v64a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8Z",
  },
  {
    name: "Government & PSU",
    iconPath:
      "M35.58,98.06a16,16,0,0,1-3.23-13.44C39.78,49.5,80,24,128,24s88.22,25.5,95.65,60.62A16,16,0,0,1,207.93,104H48.07A16,16,0,0,1,35.58,98.06Zm193.68,54.42-41.13,15L151,152.57a8,8,0,0,0-5.94,0l-37,14.81L71,152.57a8,8,0,0,0-5.7-.09l-44,16a8,8,0,0,0,5.47,15L40,178.69V184a40,40,0,0,0,40,40h96a40,40,0,0,0,40-40v-9.67l18.73-6.81a8,8,0,1,0-5.47-15ZM24,136H232a8,8,0,0,0,0-16H24a8,8,0,0,0,0,16Z",
  },
  {
    name: "Startups & Enterprises",
    iconPath:
      "M248,208h-8V128a16,16,0,0,0-16-16H168V48a16,16,0,0,0-16-16H56A16,16,0,0,0,40,48V208H32a8,8,0,0,0,0,16H248a8,8,0,0,0,0-16Zm-120,0H80V160h48Zm0-104H112v16a8,8,0,0,1-16,0V104H80a8,8,0,0,1,0-16H96V72a8,8,0,0,1,16,0V88h16a8,8,0,0,1,0,16Zm96,104H168V128h56Z",
  },
];

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    step: 1,
    phaseCode: "STEP 01",
    duration: "WEEK 1",
    title: "Get in touch",
    description: "We listen, understand your business, and identify what really matters.",
    deliverable: "Shared Goals",
    checklist: ["Listen to your goals"],
  },
  {
    step: 2,
    phaseCode: "STEP 02",
    duration: "WEEK 2",
    title: "Strategy & Scope",
    description: "We map out a clear roadmap, timeline, and architecture tailored to your goals.",
    deliverable: "Clear Roadmap",
    checklist: ["Align on scope & timeline"],
  },
  {
    step: 3,
    phaseCode: "STEP 03",
    duration: "BUILD",
    title: "Design & Build",
    description: "We craft clean interfaces and engineer scalable software with regular progress updates.",
    deliverable: "Working Software",
    checklist: ["Deliver steady milestones"],
  },
  {
    step: 4,
    phaseCode: "STEP 04",
    duration: "SUPPORT",
    title: "Launch & Scale",
    description: "We deploy smoothly, monitor performance, and support your growth long after release.",
    deliverable: "Ongoing Support",
    checklist: ["Launch smoothly & support"],
  },
];

export const STRENGTH_NUMBERS: StrengthCardItem[] = [
  {
    tag: "EXPERIENCE",
    value: "50+",
    headline: "Years of combined leadership experience",
    bullets: ["Senior Oracle & core banking architects", "Zero-junior handover accountability"],
  },
  {
    tag: "CLIENT REACH",
    value: "2+",
    headline: "Primary operating hubs served",
    bullets: ["India & UAE delivery corridors", "Flexible dedicated & hybrid pods"],
  },
  {
    tag: "ENGINEERING",
    value: "109+",
    headline: "Technology specialists",
    bullets: ["6 integrated practice lines", "24/7 L1/L2/L3 managed support"],
  },
];

export const HOME_FAQS = [
  {
    q: "What core capabilities does Quantira Technologies deliver?",
    a: "We unite six specialized practices under one roof: IT Solutions & Cloud Infrastructure, Enterprise Oracle Applications (EBS & Fusion Cloud), Custom Software & SaaS Engineering, Banking & Fintech Platforms, Data & Analytics, and Performance Digital Marketing.",
  },
  {
    q: "What Oracle EBS and Fusion Cloud services do you provide?",
    a: "Our Oracle practice covers greenfield implementations, EBS-to-Fusion Cloud migrations, Financials/HCM/SCM modules, OCI database engineering, custom OIC integrations, and ongoing L1–L3 managed support.",
  },
  {
    q: "How do you help teams improve enterprise reporting?",
    a: "We review the reports teams depend on, trace their inputs to the source systems, and agree on ownership and refresh schedules.",
  },
  {
    q: "Do you support regulated banking and fintech architectures?",
    a: "Yes. Our banking engineers design core banking integrations, real-time payment rails, open-banking API layers, KYC/reconciliation automation, and high-availability financial platforms engineered for strict auditability.",
  },
  {
    q: "Can you modernise legacy systems without disrupting operations?",
    a: "Yes. Through our Written-First Architecture Blueprint, we map incremental API wrappers, cloud migrations, and database modernization phases so live operations never suffer an all-or-nothing cutover.",
  },
  {
    q: "Where do your teams operate and can we engage internationally?",
    a: "From our engineering headquarters in Hyderabad, India, we partner with enterprise and high-growth clients across India, the UAE, and international markets using dedicated delivery pods, staff augmentation, or fixed-scope engagements.",
  },
  {
    q: "How quickly can we spin up a dedicated engineering pod?",
    a: "We assemble senior, pre-vetted engineers, Oracle specialists, or data engineers within 1–2 weeks—aligned directly with your time zone, ticketing cadence, and architecture standards.",
  },
  {
    q: "What happens after launch? Do you provide managed SLA support?",
    a: "Every system we build includes complete runbooks and optional 24/7 managed support covering cloud observability, database tuning, security patching, and continuous feature evolution.",
  },
];

interface SocialProfile {
  label: string;
  icon: string;
  url: string;
  placeholder?: boolean;
}

// Remove the placeholder flag when replacing a platform homepage with an official profile.
const SOCIAL_PROFILES: SocialProfile[] = [
  { label: "Facebook", icon: "facebook", url: "https://www.facebook.com/profile.php?id=61585066665469" },
  { label: "Instagram", icon: "instagram", url: "https://www.instagram.com/quantiratechnologies/" },
  { label: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/company/quantiratechnologies/" },
  { label: "X (Twitter)", icon: "x-twitter", url: "https://x.com/Quantiratech" },
  { label: "YouTube", icon: "youtube", url: "https://www.youtube.com/", placeholder: true },
  { label: "Medium", icon: "medium", url: "https://medium.com/", placeholder: true },
];

export const FOOTER_DATA = {
  email: "contact@quantiratechnologies.com",
  address: "6-5-654, Punjagutta Rd, Raj Bhavan Quarters Colony, Somajiguda, Hyderabad, Telangana 500082",
  officeHours: "Monday–Friday, 10:00 AM–6:00 PM IST, excluding public holidays",
  pageLinks: [
    { label: "Home", path: "/" },
    ...NAV_LINKS,
    { label: "Pricing", path: "/services/it-solutions#pricing" },
    { label: "Contact Us", path: "/contact" },
  ],
  serviceLinks: [
    { label: "IT Solutions", path: "/services/it-solutions" },
    { label: "Enterprise Applications", path: "/services/oracle-erp" },
    { label: "Software Development", path: "/services/software-development" },
    { label: "Digital Marketing", path: "/services/digital-marketing" },
    { label: "Banking & Fintech", path: "/services/banking-fintech" },
    { label: "Data & Analytics", path: "/services/data-analytics" },
  ],
  socials: SOCIAL_PROFILES.map((profile) => ({
    ...profile,
    icon: `/assets/social/${profile.icon}.svg`,
  })),
  copyright: "© 2026 Quantira Technologies India Pvt Ltd",
};
