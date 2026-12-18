export interface CareerOpening {
  slug: string;
  roleName: string;
  title: string;
  intro: string;
  type: string;
  salary: string;
  location: string;
  deadline: string;
  heroImage: string;
  quote: string;
  responsibilitiesIntro: string;
  responsibilities: string[];
  qualificationsIntro: string;
  qualifications: string[];
  benefitsIntro: string;
  benefits: string[];
  salaryDetails: string[];
  whyJoinTitle: string;
  whyJoinBody: string;
  applyPrompt: string;
}

export const CAREER_OPENINGS: CareerOpening[] = [
  {
    slug: "market-research-analyst",
    roleName: "Market Research & Strategy Analyst",
    title: "Market Research & Strategy Analyst — Turn Market Signals Into Product Roadmaps",
    intro:
      "At Quantira Technologies, every architecture and growth engagement begins with sharp commercial clarity. As a Market Research & Strategy Analyst, you will evaluate enterprise buyer landscapes, SaaS/fintech benchmarks, and competitive trends to shape executive recommendations.",
    type: "Remote / Hybrid",
    salary: "$1,600 – $2,200/month",
    location: "Hyderabad / Remote",
    deadline: "Sep 30, 2026",
    heroImage: "/media/3H5ZNHlkkJ03eXhXfjMwmVhisr8.jpeg",
    quote: "“Great technology strategies begin with disciplined research — and clear commercial insights.”",
    responsibilitiesIntro: "You will equip our consulting and engineering pods with evidence-backed market intelligence.",
    responsibilities: [
      "Analyze enterprise SaaS, fintech, and IT services market dynamics",
      "Conduct structured competitor benchmarking and feature-gap audits",
      "Synthesize buyer interviews and quantitative telemetry into clear insights",
      "Prepare executive briefing decks for C-suite strategy reviews",
      "Support pricing models and commercial forecasts for product launches",
      "Partner directly with engineering and growth leads on go-to-market plans",
    ],
    qualificationsIntro: "We seek an analytical thinker with clear written communication.",
    qualifications: [
      "Bachelor’s degree in Economics, Engineering, Business, or related field",
      "1–3 years of experience in market research, business analysis, or technology consulting",
      "Strong fluency in spreadsheet modeling, SQL or BI dashboards",
      "Ability to distill dense technical and commercial research into crisp narratives",
      "Curiosity about Oracle cloud ecosystems, fintech rails, and data platforms",
    ],
    benefitsIntro: "At Quantira Technologies, your insights guide real product investments and client transformations.",
    benefits: [
      "Competitive compensation with performance incentives",
      "Flexible hybrid schedule anchored in Hyderabad or remote",
      "Funded cloud, analytics, and domain certifications",
      "Direct exposure to senior founding leadership",
      "Work spanning enterprise IT, fintech, and software products",
    ],
    salaryDetails: [
      "Position: Full-time Market Research & Strategy Analyst",
      "Location: Hybrid (Hyderabad HQ + Remote)",
      "Compensation: $1,600 – $2,200/month (commensurate with experience)",
      "Application Window: Rolling review through Sep 30, 2026",
    ],
    whyJoinTitle: "Why join Quantira Technologies?",
    whyJoinBody:
      "You will work alongside principals and solution architects rather than sitting behind isolated spreadsheets—directly shaping discovery blueprints and enterprise product decisions.",
    applyPrompt:
      "Ready to turn market intelligence into clear product direction? Share your resume and a note on an industry shift you find compelling.",
  },
  {
    slug: "client-success-manager",
    roleName: "Client Success & Delivery Manager",
    title: "Client Success & Delivery Manager — Anchor Long-Term Enterprise Partnerships",
    intro:
      "At Quantira Technologies, delivery does not end at go-live. As a Client Success & Delivery Manager, you will serve as the primary strategic partner for enterprise accounts across India and the UAE—keeping milestones transparent, SLAs green, and relationships rock-solid.",
    type: "Full Time",
    salary: "$1,800 – $2,500/month",
    location: "Hyderabad + Hybrid",
    deadline: "Oct 15, 2026",
    heroImage: "/media/nzgQRk6UhDf5tAafasmqqSfrXs.jpeg",
    quote: "“Accountability isn’t an afterthought at Quantira — it is the standard every client experiences weekly.”",
    responsibilitiesIntro: "You will orchestrate seamless communication between client stakeholders and our engineering pods.",
    responsibilities: [
      "Serve as the primary operational point of contact for strategic accounts",
      "Lead client onboarding, discovery scheduling, and KPI alignment",
      "Track sprint velocity, SLA compliance, and milestone sign-offs",
      "Coordinate across Oracle, software engineering, and managed support teams",
      "Anticipate delivery risks early and facilitate crisp executive check-ins",
      "Identify opportunities for continuous platform optimization and expansion",
    ],
    qualificationsIntro: "We are looking for a structured, empathetic communicator who thrives in technical environments.",
    qualifications: [
      "Bachelor’s degree in Business, Information Systems, or related discipline",
      "2+ years in enterprise client success, IT project coordination, or consulting delivery",
      "Clear written and verbal executive communication skills",
      "Comfort navigating Jira, cloud delivery workflows, and SLA reporting",
      "Proactive ownership mindset across cross-functional engineering teams",
    ],
    benefitsIntro: "When our clients achieve operational stability, our teams grow together.",
    benefits: [
      "Competitive salary with quarterly delivery bonuses",
      "Flexible hybrid workspace options",
      "Mentorship from four founding industry leaders",
      "Clear progression toward Senior Engagement Lead",
      "Comprehensive health and wellness coverage",
    ],
    salaryDetails: [
      "Position: Full-time Client Success & Delivery Manager",
      "Location: Hybrid (Hyderabad HQ + Remote)",
      "Compensation: $1,800 – $2,500/month",
      "Application Window: Open through Oct 15, 2026",
    ],
    whyJoinTitle: "Why join Quantira Technologies?",
    whyJoinBody:
      "You will champion real outcomes for mission-critical enterprise and fintech clients, surrounded by senior engineers who deliver what they promise.",
    applyPrompt:
      "Excited to own strategic enterprise relationships? Send your resume and share how you turn complex project updates into client confidence.",
  },
  {
    slug: "marketing-branding-specialist",
    roleName: "Brand & Digital Growth Strategist",
    title: "Brand & Digital Growth Strategist — Build Authority for Technology Leaders",
    intro:
      "Great engineering deserves clear positioning. As a Brand & Digital Growth Strategist at Quantira Technologies, you will architect search authority (SEO), high-converting digital campaigns, and executive storytelling for Quantira and our growth clients.",
    type: "Full Time",
    salary: "$2,000 – $2,800/month",
    location: "Remote-friendly",
    deadline: "Oct 30, 2026",
    heroImage: "/media/4kqNyKjtvNOBTHf1S2SPDcJqHD4.jpeg",
    quote: "“Modern brand growth combines editorial clarity, technical SEO, and disciplined performance data.”",
    responsibilitiesIntro: "You will bridge creative storytelling with measurable pipeline generation.",
    responsibilities: [
      "Develop brand messaging frameworks and campaign roadmaps for B2B and consumer brands",
      "Lead technical SEO and content planning",
      "Manage multi-channel performance campaigns across LinkedIn, Google, and social channels",
      "Collaborate with designers and engineers to ship high-converting web experiences",
      "Track pipeline attribution, CAC efficiency, and conversion lift weekly",
    ],
    qualificationsIntro: "We want a sharp growth strategist who balances editorial craft with analytics.",
    qualifications: [
      "Bachelor’s degree in Marketing, Communications, or equivalent track record",
      "2–4 years executing B2B SaaS, technology, or omnichannel brand growth programmes",
      "Strong command of technical SEO, paid acquisition, and conversion analytics",
      "Crisp long-form and short-form copywriting discipline",
      "Proven portfolio demonstrating measurable traffic and pipeline impact",
    ],
    benefitsIntro: "Creative autonomy paired with senior strategic backing.",
    benefits: [
      "Competitive compensation with performance-linked growth incentives",
      "Remote-friendly flexibility with quarterly Hyderabad team summits",
      "Full access to modern creative and analytics toolchains",
      "Collaborative culture where sharp ideas ship fast",
    ],
    salaryDetails: [
      "Position: Full-time Brand & Digital Growth Strategist",
      "Location: Remote-friendly / Hybrid",
      "Compensation: $2,000 – $2,800/month",
      "Application Window: Open through Oct 30, 2026",
    ],
    whyJoinTitle: "Why join Quantira Technologies?",
    whyJoinBody:
      "Skip vanity metrics—partner directly with product builders and leadership teams to craft campaigns that generate real enterprise demand.",
    applyPrompt:
      "Share your resume, portfolio links, and a campaign case study you are proud of leading.",
  },
  {
    slug: "business-consultant",
    roleName: "Enterprise Technology Consultant",
    title: "Enterprise Technology Consultant — Align Systems Architecture With Commercial Growth",
    intro:
      "As an Enterprise Technology Consultant at Quantira Technologies, you will bridge the executive suite and our engineering teams—leading written-first discovery workshops, scoping cloud and Oracle roadmaps, and guiding clients from concept to production.",
    type: "Full Time",
    salary: "$2,500 – $3,200/month",
    location: "Hybrid (Hyderabad)",
    deadline: "Nov 15, 2026",
    heroImage: "/media/tT2z53BsBePBjxGWYbYCzmg35M.jpeg",
    quote: "“The best consulting never hides behind slide decks—it produces actionable architecture that engineers love to build.”",
    responsibilitiesIntro: "You will shape Quantira’s Written-First Discovery Blueprints across diverse industries.",
    responsibilities: [
      "Lead stakeholder discovery workshops across IT, finance, Oracle ERP, and data initiatives",
      "Author clear architectural roadmaps, scope matrices, and ROI models",
      "Coordinate solution architects across software, cloud, and fintech verticals",
      "Present structured transformation proposals to founders and CIOs",
      "Stay engaged through execution reviews to ensure business KPIs are realized",
    ],
    qualificationsIntro: "Ideal candidates pair commercial acumen with genuine systems fluency.",
    qualifications: [
      "Bachelor’s or Master’s degree in Engineering, Finance, Information Systems, or MBA",
      "2–5 years in technology consulting, pre-sales architecture, or enterprise delivery",
      "Exceptional written clarity when translating complex technical trade-offs",
      "Familiarity with ERP modernization, cloud computing, or workflow automation",
      "Confidence presenting directly to senior decision-makers across India and UAE",
    ],
    benefitsIntro: "High-ownership consulting with zero bureaucracy.",
    benefits: [
      "Competitive executive-track salary and performance bonuses",
      "Hybrid schedule with modern workspace in Somajiguda, Hyderabad",
      "Sponsored technical certifications (AWS, Oracle, data architecture)",
      "Collaborative, transparent leadership team",
    ],
    salaryDetails: [
      "Position: Full-time Enterprise Technology Consultant",
      "Location: Hybrid (Hyderabad HQ + Client Travel)",
      "Compensation: $2,500 – $3,200/month",
      "Application Window: Open through Nov 15, 2026",
    ],
    whyJoinTitle: "Why join Quantira Technologies?",
    whyJoinBody:
      "At Quantira, consultants don’t throw decks over a wall—you partner side-by-side with principal engineers to see your blueprint become live production systems.",
    applyPrompt:
      "Ready to architect consequential enterprise transformations? Submit your resume and tell us about a complex systems challenge you helped solve.",
  },
];

export const CAREER_COMPANY_BENEFITS: string[] = [
  "Senior Ownership Early",
  "Competitive Pay & Bonuses",
  "Hybrid Flexibility",
  "Principal Mentorship",
  "Sponsored Cloud & Oracle Certs",
  "Modern Development Tools",
  "Cross-Border Exposure (IN & UAE)",
  "Fast Leadership Tracks",
  "Written-First Culture",
  "Performance Recognition",
  "Comprehensive Health Cover",
  "Continuous Learning Budget",
];

// Jobs close at the end of the published date in Hyderabad.
export function isCareerOpen(job: CareerOpening, now = Date.now()) {
  return now <= Date.parse(`${job.deadline} 23:59:59 GMT+0530`);
}
