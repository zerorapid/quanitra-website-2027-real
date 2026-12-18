import { STOCK_PHOTOS } from "./stockPhotos.ts";
export interface ServiceTier {
  name: string;
  features: string[];
  price: string;
}

export interface ServiceProcessStep {
  title: string;
  description: string;
}

export interface ServiceBenefit {
  title: string;
  description: string;
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServiceItem {
  slug: string;
  title: string;
  summary: string;
  icon: string;
  photo: string;
  photoAlt: string;
  subItems: string[];
  detail: {
    slug: string;
    tag: string;
    headline: string;
    lead: string;
    heroQuote?: string;
    whyHeading: string;
    whyIntro: string;
    whyBullets: string[];
    whyOutro: string;
    procHeading: string;
    processSteps: ServiceProcessStep[];
    benHeading: string;
    benefits: ServiceBenefit[];
    benQuote: string;
    whoHeading: string;
    whoList: string[];
    priceHeading: string;
    priceSubheading: string;
    tiers: ServiceTier[];
    pricingNote: string;
    faqs: ServiceFaq[];
    finalHeading: string;
    finalBody: string;
    ctaHeading: string;
    ctaBody: string;
  };
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "it-solutions",
    title: "IT Solutions",
    summary:
      "Build a stronger technology foundation with reliable infrastructure, connected systems, and dedicated engineers to scale your operations.",
    icon: "/assets/shapes/sg-it-cloud.svg",
    photo: STOCK_PHOTOS.office.src,
    photoAlt: STOCK_PHOTOS.office.alt,
    subItems: [
      "IT CONSULTING",
      "IT INFRASTRUCTURE",
      "CLOUD & AWS SOLUTIONS",
      "BUSINESS AUTOMATION",
      "SYSTEM INTEGRATION",
      "IT STAFF AUGMENTATION",
      "OFFSHORE DELIVERY",
      "APPLICATION MAINTENANCE",
      "MANAGED IT SERVICES",
    ],
    detail: {
      slug: "it-solutions",
      tag: "IT SOLUTIONS",
      headline: "Resilient IT architecture, cloud operations, and offshore delivery built for scale",
      lead: "Modern enterprises lose velocity when infrastructure is fragmented, cloud spend spikes unmonitored, and internal teams spend more time firefighting than shipping. Quantira’s IT Solutions practice unifies cloud architecture, systems integration, automation, and 24/7 managed SRE under single-team accountability.",
      heroQuote:
        "“Reliable infrastructure shouldn’t slow down ambition — it should make every release boringly predictable.”",
      whyHeading: "Why unified IT architecture matters",
      whyIntro:
        "Disconnected vendors and ad-hoc scripting create brittle production environments. A cohesive infrastructure foundation answers the operational questions that decide enterprise agility:",
      whyBullets: [
        "How do we eliminate single points of failure across hybrid cloud and on-prem?",
        "Where is cloud compute and licensing spend leaking without ROI?",
        "How fast can core systems recover under security or traffic stress?",
        "How do we expand engineering capacity without diluting code standards?",
      ],
      whyOutro:
        "With Quantira, infrastructure becomes a measurable asset governed by clear SLAs.",
      procHeading: "Our IT transformation delivery process",
      processSteps: [
        {
          title: "Step 1: Infrastructure & Spend Audit",
          description:
            "We inspect your cloud accounts, network topology, security posture, and operational runbooks to isolate reliability and cost leaks.",
        },
        {
          title: "Step 2: Target Cloud & Integration Blueprint",
          description:
            "Before migrating a workload, our architects write a clear AWS, Azure, or hybrid topology alongside IaC and identity boundaries.",
        },
        {
          title: "Step 3: Zero-Disruption Implementation",
          description:
            "Our engineering pods automate provisioning, wire CI/CD pipelines, integrate enterprise APIs, and harden observability dashboards.",
        },
        {
          title: "Step 4: 24/7 Managed SRE & Evolution",
          description:
            "Post-cutover, our L1–L3 operations teams maintain uptime SLAs, patch infrastructure, and continuously optimize cloud economics.",
        },
      ],
      benHeading: "Outcomes from our IT Solutions practice",
      benefits: [
        {
          title: "High-availability uptime",
          description:
            "Multi-AZ resilience, automated failover testing, and proactive alerting protect customer-facing workflows around the clock.",
        },
        {
          title: "Disciplined cloud economics",
          description:
            "Rightsizing, autoscaling guardrails, and FinOps telemetry routinely trim 20–35% from bloated infrastructure invoices.",
        },
        {
          title: "Seamless systems integration",
          description:
            "Connect ERP, billing, HR, and internal portals over documented, fault-tolerant API and event-driven pipelines.",
        },
        {
          title: "Elastic engineering pods",
          description:
            "Scale rapidly with vetted Hyderabad-based cloud, DevOps, and QA engineers embedded directly inside your workflow.",
        },
      ],
      benQuote:
        "“Written-first architecture eliminates guesswork before a single production server is provisioned.”",
      whoHeading: "Who partners with our IT Solutions practice?",
      whoList: [
        "Mid-market enterprises consolidating legacy servers onto AWS or OCI",
        "Distributed organizations seeking 24/7 L1–L3 managed IT operations",
        "Product leaders scaling dedicated offshore engineering pods from Hyderabad",
        "Operations teams automating manual reconciliation across disparate apps",
      ],
      priceHeading: "IT Solutions engagement models",
      priceSubheading:
        "Transparent entry points tailored to infrastructure scale, SLA tier, and pod size:",
      tiers: [
        {
          name: "Cloud & Infra Blueprint",
          features: [
            "Full cloud & network architecture audit",
            "Security, IAM & FinOps gap analysis",
            "Written migration & integration roadmap",
          ],
          price: "$2,500",
        },
        {
          name: "Managed Cloud & Automation",
          features: [
            "Infrastructure-as-Code (Terraform/CDK)",
            "CI/CD & centralized observability stack",
            "Business-hours SLA + monthly FinOps review",
          ],
          price: "$4,800/mo",
        },
        {
          name: "Dedicated Offshore IT Pod",
          features: [
            "Senior Cloud Architect + SRE & Support team",
            "24/7 L1/L2/L3 incident response SLA",
            "Custom system integrations & staff augmentation",
          ],
          price: "Custom",
        },
      ],
      pricingNote:
        "Scope scales cleanly by workload count, compliance tier, and coverage hours. Request a written estimate within 48 hours.",
      faqs: [
        {
          q: "Can Quantira take over existing AWS or hybrid infrastructure without downtime?",
          a: "Yes. We begin with a read-only audit of your Terraform, IAM, networking, and monitoring state, document a clear transition checklist, and assume operational stewardship in phased handovers without interrupting live workloads.",
        },
        {
          q: "How quickly can you deploy an offshore delivery or staff augmentation pod?",
          a: "Pre-vetted cloud, DevOps, full-stack, and support specialists from our Hyderabad engineering center integrate into your Slack, Jira, and Git workflows within 1–2 weeks.",
        },
        {
          q: "Do you handle L1, L2, and L3 application maintenance?",
          a: "Yes. Our managed services cover monitoring, root-cause diagnostics, security patching, database tuning, and code-level bug remediation under unified SLA reporting.",
        },
        {
          q: "Which cloud platforms do your architects specialize in?",
          a: "We architect production environments across Amazon Web Services (AWS), Oracle Cloud Infrastructure (OCI), Microsoft Azure, and hybrid enterprise data centers.",
        },
        {
          q: "What deliverables do we own after an IT Consulting discovery phase?",
          a: "You keep the complete topology diagrams, security baseline matrix, FinOps savings projection, and phased implementation roadmap—completely portable whether you execute internally or with Quantira.",
        },
      ],
      finalHeading: "Operational certainty by design",
      finalBody:
        "Growth breaks fragile infrastructure fast. Quantira pairs senior systems architects with disciplined operational runbooks so every expansion milestone sits on resilient ground.",
      ctaHeading: "Ready to strengthen your IT backbone?",
      ctaBody:
        "Speak with a Quantira Principal Solutions Architect to map your cloud, automation, or managed services roadmap.",
    },
  },
  {
    slug: "oracle-erp",
    title: "Enterprise Applications",
    summary:
      "Connect finance, HR, supply chain, and operations with deep Oracle E-Business Suite and Fusion Cloud expertise built for clarity.",
    icon: "/assets/shapes/sg-oracle-erp.svg",
    photo: STOCK_PHOTOS.review.src,
    photoAlt: STOCK_PHOTOS.review.alt,
    subItems: [
      "ORACLE E-BUSINESS SUITE",
      "ORACLE FUSION CLOUD",
      "ORACLE ERP & FINANCIALS",
      "ORACLE HCM",
      "ORACLE SCM",
      "ORACLE DATABASE & OCI",
      "IMPLEMENTATION & MIGRATION",
      "CUSTOM ERP & CRM",
      "ORACLE CONSULTING & SUPPORT",
    ],
    detail: {
      slug: "oracle-erp",
      tag: "ENTERPRISE APPLICATIONS",
      headline: "Oracle EBS, Fusion Cloud & Enterprise ERP built for mission-critical decisions",
      lead: "Your ERP is the operational nervous system of the enterprise—yet too many Oracle environments are held back by brittle customizations, slow month-end closes, and disconnected reporting. Quantira’s Enterprise Applications practice modernizes Oracle E-Business Suite, accelerates Fusion Cloud migrations, and keeps core financials, HCM, and SCM running at peak speed.",
      heroQuote:
        "“Zero-drama Oracle migrations start with mapping real business processes before touching a single module.”",
      whyHeading: "Why specialized Oracle governance matters",
      whyIntro:
        "Generic system integrators delegate Oracle upgrades to junior analysts—causing audit exceptions, broken integrations, and blown budgets. Senior functional and technical ownership eliminates critical friction:",
      whyBullets: [
        "Slow multi-entity financial consolidation and manual close reconciliations",
        "Legacy Oracle EBS R12 customizations blocking cloud upgrades",
        "Fragmented OIC integrations between CRM, banking portals, and ERP",
        "Database bottlenecks and escalating OCI licensing costs",
      ],
      whyOutro:
        "With Quantira’s Oracle principals leading delivery, your enterprise applications work as one unified platform.",
      procHeading: "Our Oracle & ERP delivery methodology",
      processSteps: [
        {
          title: "Step 1: Functional Fit-Gap & CEMLI Audit",
          description:
            "We catalog every custom extension, report, workflow, and interface to distinguish genuine business differentiators from redundant technical debt.",
        },
        {
          title: "Step 2: Fusion Cloud / EBS Target Architecture",
          description:
            "Our architects define data conversion templates, chart-of-accounts governance, security roles, and Oracle Integration Cloud (OIC) orchestration.",
        },
        {
          title: "Step 3: Iterative Build, CRP & Reconciliation",
          description:
            "We run structured Conference Room Pilots (CRPs), automated regression testing, and full trial-balance parallel validation before production cutover.",
        },
        {
          title: "Step 4: Hypercare & Quarterly Cloud Governance",
          description:
            "Beyond go-live, our Oracle functional and DBA specialists manage quarterly Fusion updates, performance tuning, and continuous process automation.",
        },
      ],
      benHeading: "Benefits of partnering with Quantira Oracle Principals",
      benefits: [
        {
          title: "Clean EBS-to-Fusion migrations",
          description:
            "Retire legacy customizations responsibly using Oracle APEX and OIC side-by-side extensions while preserving clean audit trails.",
        },
        {
          title: "Accelerated month-end close",
          description:
            "Streamline sub-ledger accounting, automated bank reconciliations, and OTBI/BI Publisher reporting for instant executive visibility.",
        },
        {
          title: "Unified Financials, HCM & SCM",
          description:
            "Eliminate manual spreadsheets between procurement, inventory, payroll, and general ledger teams across legal entities.",
        },
        {
          title: "Hardened Oracle DB & OCI tuning",
          description:
            "Senior Oracle DBAs optimize PL/SQL workloads, Data Guard disaster recovery, and OCI compute topologies.",
        },
      ],
      benQuote:
        "“An ERP succeeds when finance, supply chain, and HR trust the numbers on screen without side spreadsheets.”",
      whoHeading: "Who relies on our Enterprise Applications team?",
      whoList: [
        "Multi-entity groups upgrading from Oracle EBS 12.x to Fusion Cloud ERP",
        "Manufacturing and distribution enterprises unifying Oracle SCM and Financials",
        "CIOs needing senior functional & technical Oracle AMS support without agency bloat",
        "Organizations building custom CRM, procurement, or vendor portals around core ERP",
      ],
      priceHeading: "Enterprise Applications engagement tiers",
      priceSubheading:
        "Structured consulting and managed service options scoped cleanly to your Oracle footprint:",
      tiers: [
        {
          name: "Oracle Health Check & Roadmap",
          features: [
            "EBS / Fusion configuration & CEMLI audit",
            "Database performance & OCI cost review",
            "Written modernization or upgrade blueprint",
          ],
          price: "$3,500",
        },
        {
          name: "Managed Oracle AMS",
          features: [
            "Functional & technical support (Fin/SCM/HCM)",
            "OIC integrations & BIP/OTBI report delivery",
            "Quarterly Fusion release impact testing",
          ],
          price: "$5,500/mo",
        },
        {
          name: "Full Implementation / Migration",
          features: [
            "End-to-end EBS-to-Fusion or greenfield ERP",
            "Dedicated Principal Architect & functional leads",
            "Parallel validation, UAT, cutover & hypercare",
          ],
          price: "Custom",
        },
      ],
      pricingNote:
        "Engagement budgets depend on module count, legal entities, and legacy data volume. Contact us for a tailored SOW.",
      faqs: [
        {
          q: "Can we transition from Oracle E-Business Suite R12 to Fusion Cloud in phases?",
          a: "Yes. Many multi-entity clients modernize Financials and Procurement first—or stabilize co-existence via Oracle Integration Cloud (OIC)—before migrating Supply Chain and HCM in planned waves.",
        },
        {
          q: "How do you handle heavy legacy EBS custom forms and reports?",
          a: "During discovery we classify every CEMLI object: standard Fusion functionality replaces ~60% natively, while essential workflows are cleanly re-architected on Oracle APEX or VBCS outside the core.",
        },
        {
          q: "Do you provide ongoing DBA and Oracle Cloud Infrastructure (OCI) management?",
          a: "Yes. Our Oracle DBAs handle patching, performance diagnostics, RMAN backup verification, Data Guard DR drills, and OCI cost governance.",
        },
        {
          q: "What Oracle Fusion quarterly patch support is included in Managed AMS?",
          a: "Every quarter our team reviews Oracle’s release notes, runs automated regression suites across critical financial and SCM flows in staging, and resolves deprecations before production updates hit.",
        },
        {
          q: "Can Quantira integrate Oracle ERP with custom banking or e-commerce systems?",
          a: "Yes. We build audited REST, SOAP, and event-driven integrations linking Oracle Financials/SCM with banking host-to-host channels, payment gateways, Salesforce, and bespoke portals.",
        },
      ],
      finalHeading: "Enterprise control without complexity",
      finalBody:
        "Your Oracle investment should empower leaders with real-time truth—not trap teams in maintenance tickets. Quantira delivers principal-led ERP governance that scales cleanly as your footprint grows.",
      ctaHeading: "Planning an Oracle upgrade or migration?",
      ctaBody:
        "Schedule a technical assessment with Co-Founder M L N Kameswara Rao and our Oracle Architecture team.",
    },
  },
  {
    slug: "software-development",
    title: "Software Development",
    summary:
      "From architectural blueprint to production release, we engineer custom web, mobile, and SaaS software that scales cleanly with your business.",
    icon: "/assets/shapes/sg-software.svg",
    photo: STOCK_PHOTOS.team.src,
    photoAlt: STOCK_PHOTOS.team.alt,
    subItems: [
      "CUSTOM SOFTWARE",
      "WEB APPLICATIONS",
      "MOBILE APPLICATIONS",
      "SAAS & PRODUCT ENGINEERING",
      "WEBSITE DEVELOPMENT",
      "UI/UX DESIGN",
      "API DEVELOPMENT & INTEGRATION",
      "CLOUD-NATIVE DEVELOPMENT",
      "LEGACY MODERNISATION",
    ],
    detail: {
      slug: "software-development",
      tag: "SOFTWARE DEVELOPMENT",
      headline: "Custom software, SaaS platforms, and legacy modernization engineered to last",
      lead: "Off-the-shelf tools force compromises at scale, while rushed custom builds collapse under technical debt. Quantira engineers modern web platforms, mobile apps, multi-tenant SaaS products, and resilient APIs designed with clean domain architecture, human-centered UI/UX, and automated quality gates from sprint one.",
      heroQuote:
        "“Clean software isn’t measured by lines written — it is measured by how effortlessly teams ship year three features.”",
      whyHeading: "Why engineering craftsmanship decides ROI",
      whyIntro:
        "Too many software vendors rush into coding without locking down data models, API contracts, or user journeys. Sound product engineering protects your capital:",
      whyBullets: [
        "Eliminates costly rewrites caused by tightly coupled early prototypes",
        "Delivers fast, accessible web and mobile experiences users actually adopt",
        "Unlocks trapped business logic inside aging desktop or monolith apps",
        "Maintains full source, CI/CD, and architectural documentation under your ownership",
      ],
      whyOutro:
        "We ship maintainable codebases your internal engineers will be proud to inherit.",
      procHeading: "Our product engineering lifecycle",
      processSteps: [
        {
          title: "Step 1: Product Discovery & UX Prototyping",
          description:
            "We validate core user flows, design interactive Figma prototypes, and lock down domain data models and API contracts.",
        },
        {
          title: "Step 2: Cloud-Native Architecture & Stack",
          description:
            "We establish TypeScript/React, Node/Python/Go services, relational schemas, automated test harnesses, and CI/CD pipelines.",
        },
        {
          title: "Step 3: Iterative Milestone Sprints",
          description:
            "Bi-weekly shippable releases give stakeholders hands-on staging environments with zero black-box surprises.",
        },
        {
          title: "Step 4: Security Hardening & Scale Support",
          description:
            "Load testing, observability instrumentation, penetration review, and optional long-term feature pods carry you post-launch.",
        },
      ],
      benHeading: "Benefits of Quantira Software Engineering",
      benefits: [
        {
          title: "True full-stack ownership",
          description:
            "From pixel-crisp UI/UX systems to distributed backend microservices and cloud Terraform, one unified team ships the entire stack.",
        },
        {
          title: "Clean legacy modernization",
          description:
            "Wrap fragile legacy systems behind modern REST/GraphQL APIs and strangle monoliths incrementally without halting daily business.",
        },
        {
          title: "Built for multi-tenancy & APIs",
          description:
            "Role-based permissions, audit logs, webhook ecosystems, and rate-limited public APIs engineered into SaaS foundations early.",
        },
        {
          title: "Transparent sprint telemetry",
          description:
            "Direct access to Git repositories, staging builds, automated test coverage, and weekly engineering demos.",
        },
      ],
      benQuote:
        "“Great software removes friction for customers on the front end and complexity for engineers under the hood.”",
      whoHeading: "Who builds with Quantira Software Development?",
      whoList: [
        "Enterprises replacing brittle spreadsheets with unified internal web portals",
        "B2B & B2C founders launching commercial SaaS products or mobile platforms",
        "Engineering leaders modernizing legacy .NET, Java, or PHP monoliths to cloud-native",
        "Product teams requiring high-craft UI/UX redesign alongside API engineering",
      ],
      priceHeading: "Software Development engagement options",
      priceSubheading:
        "Flexible product discovery, fixed-milestone MVP builds, and dedicated engineering pods:",
      tiers: [
        {
          name: "Product Architecture & UX Sprint",
          features: [
            "Interactive Figma UX & design system",
            "System architecture & API contract spec",
            "Prioritized MVP build & cost breakdown",
          ],
          price: "$3,200",
        },
        {
          name: "MVP / Platform Build",
          features: [
            "Production web or mobile app + APIs",
            "CI/CD, automated tests & cloud deploy",
            "Full source & documentation transfer",
          ],
          price: "$12,000+",
        },
        {
          name: "Dedicated Product Pod",
          features: [
            "Senior Tech Lead + Full-Stack & QA engineers",
            "Continuous feature delivery & modernization",
            "Shared Slack, Jira & sprint ceremonies",
          ],
          price: "Custom",
        },
      ],
      pricingNote:
        "Timelines and investment reflect scope, third-party integrations, and compliance requirements. Every project starts with a fixed discovery plan.",
      faqs: [
        {
          q: "What technology stack does Quantira specialize in for custom software?",
          a: "We primarily engineer with React, Next.js, TypeScript, Node.js, Python, Go, React Native/Flutter, PostgreSQL, Redis, and AWS/OCI cloud services—selecting pragmatic, well-supported stacks tailored to your team.",
        },
        {
          q: "Do we retain 100% ownership of the source code and IP?",
          a: "Always. All repositories, cloud infrastructure scripts, UI Figma files, and intellectual property belong 100% to your organization from day one.",
        },
        {
          q: "How do you approach legacy modernization without disrupting current users?",
          a: "We apply the strangler-fig pattern: documenting existing data flows, introducing an API gateway layer, migrating high-value modules incrementally to modern services, and validating parity before retiring legacy components.",
        },
        {
          q: "Can Quantira design the UI/UX as well as build the application?",
          a: "Yes. Our product designers and front-end engineers collaborate inside the same pod—creating WCAG-accessible design systems, interactive prototypes, and responsive production interfaces.",
        },
        {
          q: "What happens if our product needs rapid iteration after MVP launch?",
          a: "Many clients retain a compact Quantira engineering pod for post-launch roadmap sprints, customer-requested integrations, and performance scaling while hiring or onboarding their internal team.",
        },
      ],
      finalHeading: "Software built for year five, not just demo day",
      finalBody:
        "Whether launching a flagship SaaS platform or untangling ten-year-old internal tooling, Quantira pairs product taste with disciplined systems engineering.",
      ctaHeading: "Have a software product or modernization roadmap?",
      ctaBody:
        "Share your product requirements with us and receive a structured engineering proposal within 72 hours.",
    },
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    summary:
      "Be discovered by enterprise buyers and remembered across search and relevant digital channels.",
    icon: "/assets/shapes/sg-growth.svg",
    photo: STOCK_PHOTOS.cafeLaptop.src,
    photoAlt: STOCK_PHOTOS.cafeLaptop.alt,
    subItems: [
      "BRAND STRATEGY & IDENTITY",
      "TECHNICAL SEO",
      "PERFORMANCE MARKETING",
      "SOCIAL MEDIA MARKETING",
      "CONTENT CREATION",
      "LEAD GENERATION",
      "EMAIL MARKETING",
      "VIDEO & CREATIVE PRODUCTION",
      "DIGITAL ANALYTICS",
    ],
    detail: {
      slug: "digital-marketing",
      tag: "DIGITAL MARKETING",
      headline: "Authority-driven brand strategy, SEO, and measurable pipeline growth",
      lead: "Modern B2B and consumer buyers investigate brands across search engines, LinkedIn, and video long before ever booking a sales call. Quantira blends technical SEO, sharp brand positioning, creative production, and full-funnel attribution to turn visibility into qualified pipeline.",
      heroQuote:
        "“Visibility without positioning wastes ad spend; clarity paired with technical distribution compounds pipeline.”",
      whyHeading: "Why integrated growth engineering matters",
      whyIntro:
        "Disconnected creative agencies and isolated media buyers burn budget chasing vanity impressions. Modern demand architecture connects brand credibility directly to CRM revenue:",
      whyBullets: [
        "Improves discoverability through clear service pages and technical SEO",
        "Aligns messaging with actual enterprise buyer objections and deal cycles",
        "Eliminates blind ad spend through server-side attribution and cohort analytics",
        "Turns technical expertise into flagship case studies, video, and social proof",
      ],
      whyOutro:
        "Every campaign is measured by qualified pipeline velocity, not empty clicks.",
      procHeading: "Our digital growth execution framework",
      processSteps: [
        {
          title: "Step 1: Positioning, Funnel & Search Audit",
          description:
            "We benchmark your brand narrative, technical SEO health, organic visibility, and paid acquisition efficiency against category leaders.",
        },
        {
          title: "Step 2: Identity, Messaging & Web Conversion",
          description:
            "We sharpen visual identity, executive copywriting, landing page architecture, and high-trust proof assets.",
        },
        {
          title: "Step 3: Multi-Channel Distribution",
          description:
            "We deploy structured technical SEO content hubs, LinkedIn executive presence, targeted paid acquisition, and lifecycle email.",
        },
        {
          title: "Step 4: Revenue Attribution & Optimization",
          description:
            "Monthly cohort analytics reveal exact cost-per-qualified-opportunity so budget shifts steadily toward highest-ROI channels.",
        },
      ],
      benHeading: "Benefits of Quantira Digital Marketing",
      benefits: [
        {
          title: "Technical SEO and content",
          description:
            "Structured schema, deep technical content, and authoritative citations make pages easier to discover and understand.",
        },
        {
          title: "High-trust B2B & brand identity",
          description:
            "Position your company with executive-grade visual design, video storytelling, and crisp enterprise copywriting.",
        },
        {
          title: "Disciplined performance campaigns",
          description:
            "Tight audience targeting, continuous creative testing, and conversion-rate engineering maximize return on media spend.",
        },
        {
          title: "Full-funnel data clarity",
          description:
            "Unified analytics connecting ad impressions, organic sessions, form fills, and closed CRM revenue.",
        },
      ],
      benQuote:
        "“Great brands make buyers feel confident before your sales team even joins the first call.”",
      whoHeading: "Who partners with our Digital Growth team?",
      whoList: [
        "B2B technology and SaaS companies scaling qualified enterprise lead generation",
        "High-growth retail & D2C brands building omnichannel authority and retention",
        "Established companies modernizing outdated branding and low-converting websites",
        "Leadership teams seeking unified creative, technical SEO, and analytics under one roof",
      ],
      priceHeading: "Digital Marketing retainer packages",
      priceSubheading:
        "Focused brand foundations and full-funnel growth retainers tailored to stage and velocity:",
      tiers: [
        {
          name: "Brand & Search Foundation",
          features: [
            "Brand positioning & visual identity system",
            "Technical SEO & schema architecture",
            "Analytics & conversion tracking setup",
          ],
          price: "$2,200",
        },
        {
          name: "Demand & Authority Retainer",
          features: [
            "Ongoing SEO & executive content engine",
            "Paid search & LinkedIn/social demand campaigns",
            "Monthly attribution & CRO optimization",
          ],
          price: "$3,500/mo",
        },
        {
          name: "Full-Funnel Growth Studio",
          features: [
            "Dedicated Strategist, Creative & Performance pod",
            "Video & creative production + ABM campaigns",
            "CRM lifecycle automation & executive reporting",
          ],
          price: "Custom",
        },
      ],
      pricingNote:
        "Media budgets are managed transparently directly through client ad accounts with zero hidden agency markups.",
      faqs: [
        {
          q: "What is included in a technical SEO review?",
          a: "We review crawling, page metadata, redirects, internal links, and how service pages are organized. We prioritize fixes based on the site and your goals.",
        },
        {
          q: "How quickly do organic SEO and content initiatives produce qualified leads?",
          a: "Technical fixes and conversion-page updates often lift pipeline within 30–60 days, while compounding organic search authority typically builds meaningful momentum across 3–6 months—often paired early with targeted paid campaigns.",
        },
        {
          q: "Can you refresh our brand identity and marketing site together?",
          a: "Yes. Because our Digital Marketing strategists sit directly beside Quantira’s UI/UX designers and software developers, brand refreshes ship seamlessly into fast, high-converting web experiences.",
        },
        {
          q: "Do we keep ownership of our ad accounts, creative assets, and analytics?",
          a: "Yes. All ad accounts, analytics properties, raw video/design source files, and copy remain 100% under your company’s direct ownership.",
        },
        {
          q: "How do you measure marketing ROI for B2B enterprises?",
          a: "We track qualified demo/consultation requests, sales-accepted pipeline value, cost per qualified opportunity, and organic share-of-voice—not vanity impression counts.",
        },
      ],
      finalHeading: "Turn market expertise into measurable demand",
      finalBody:
        "When technical credibility meets sharp storytelling and disciplined analytics, customer acquisition stops feeling unpredictable.",
      ctaHeading: "Ready to compound qualified demand?",
      ctaBody:
        "Connect with our Digital Growth team to audit your current brand visibility, search rankings, and conversion funnel.",
    },
  },
  {
    slug: "banking-fintech",
    title: "Banking & Fintech",
    summary:
      "Deep financial domain fluency meets modern systems engineering to power core banking integrations, payment rails, and compliant fintech platforms.",
    icon: "/assets/shapes/sg-fintech.svg",
    photo: STOCK_PHOTOS.office.src,
    photoAlt: STOCK_PHOTOS.office.alt,
    subItems: [
      "CORE BANKING SOLUTIONS",
      "DIGITAL BANKING PLATFORMS",
      "PAYMENT SYSTEMS",
      "OPEN BANKING",
      "BANKING API INTEGRATIONS",
      "FINTECH PRODUCT ENGINEERING",
      "BANKING MODERNISATION",
      "DIGITAL FINANCIAL SERVICES",
      "BANKING TECHNOLOGY CONSULTING",
    ],
    detail: {
      slug: "banking-fintech",
      tag: "BANKING & FINTECH",
      headline: "High-integrity banking platforms, payment integrations, and fintech engineering",
      lead: "Financial infrastructure leaves zero margin for ambiguity. Whether modernizing legacy core banking workflows, launching open-banking API ecosystems, or engineering high-volume payment reconciliation products, Quantira combines domain banking expertise with hardened, auditable software delivery.",
      heroQuote:
        "“In financial systems, speed matters only when ledger integrity, security, and auditability are unshakeable.”",
      whyHeading: "Why domain-fluent fintech engineering matters",
      whyIntro:
        "Generalist software shops underestimate idempotency, settlement edge cases, regulatory audit trails, and real-time reconciliation. Financial technology demands specialized rigor:",
      whyBullets: [
        "Idempotent payment orchestration and automated ledger reconciliation",
        "Secure ISO 20022, UPI, SWIFT, and open-banking REST API gateways",
        "Zero-trust authentication, KYC/AML workflow integration, and immutable audit logs",
        "High-availability core banking modernization without risky big-bang cutovers",
      ],
      whyOutro:
        "We engineer financial platforms built to pass both user scrutiny and regulatory audits.",
      procHeading: "Our financial systems engineering process",
      processSteps: [
        {
          title: "Step 1: Domain, Compliance & Ledger Discovery",
          description:
            "We map settlement flows, regulatory constraints, KYC/AML touchpoints, and core banking interfaces before architecting APIs.",
        },
        {
          title: "Step 2: Resilient Security & API Blueprint",
          description:
            "We specify encryption boundaries, key management, role isolation, fault recovery, and double-entry ledger invariants.",
        },
        {
          title: "Step 3: Hardened Build & Partner Sandboxing",
          description:
            "Engineers build digital banking apps, payment rails, and reconciliation engines validated against realistic edge-case load simulations.",
        },
        {
          title: "Step 4: Audit Readiness & 24/7 Operations",
          description:
            "Continuous telemetry, automated anomaly alerting, and disciplined incident runbooks safeguard production financial flows.",
        },
      ],
      benHeading: "Outcomes from Quantira Banking & Fintech",
      benefits: [
        {
          title: "Seamless open-banking connectivity",
          description:
            "Standardized, well-documented APIs connect partner ecosystems, corporate treasury ERPs, and customer channels cleanly.",
        },
        {
          title: "Real-time reconciliation clarity",
          description:
            "Eliminate manual settlement spreadsheets with automated exception detection across gateways and bank feeds.",
        },
        {
          title: "Frictionless digital onboarding",
          description:
            "Streamline KYC, document verification, and omnichannel customer journeys across mobile and web.",
        },
        {
          title: "Modernize around core ledgers",
          description:
            "Layer fast digital experiences and microservice APIs atop existing core banking platforms safely.",
        },
      ],
      benQuote:
        "“Trusted financial products turn complex compliance rules into calm, effortless customer journeys.”",
      whoHeading: "Who partners with our Banking & Fintech practice?",
      whoList: [
        "Financial institutions launching mobile & web digital banking experiences",
        "Fintechs building lending, treasury, escrow, or multi-rail payment platforms",
        "Enterprises integrating host-to-host banking APIs directly into Oracle ERP",
        "Institutions modernizing legacy batch reconciliation into real-time pipelines",
      ],
      priceHeading: "Banking & Fintech engagement models",
      priceSubheading:
        "Structured architecture discovery, product engineering, and long-term platform pods:",
      tiers: [
        {
          name: "Fintech Architecture & Risk Blueprint",
          features: [
            "Payment & ledger architecture design",
            "Security, API gateway & compliance mapping",
            "Vendor/rail evaluation & implementation plan",
          ],
          price: "$4,500",
        },
        {
          name: "Digital Banking / API Integration",
          features: [
            "Payment rail or open-banking API suite",
            "Automated KYC & reconciliation workflows",
            "Load testing & security hardening",
          ],
          price: "$18,000+",
        },
        {
          name: "Dedicated Fintech Engineering Pod",
          features: [
            "Banking domain lead + senior backend/frontend devs",
            "Continuous feature delivery & core modernization",
            "Strict SLA monitoring & audit telemetry",
          ],
          price: "Custom",
        },
      ],
      pricingNote:
        "Engagements are structured around strict NDA governance, compliance jurisdictions, and throughput SLAs.",
      faqs: [
        {
          q: "Can Quantira integrate banking payment feeds directly with our ERP?",
          a: "Yes. We frequently bridge host-to-host bank APIs, ISO 20022 statements, and payment gateways directly with Oracle E-Business Suite, Fusion Cloud, and custom corporate treasury ledgers.",
        },
        {
          q: "How do you guarantee transactional safety and prevent duplicate charges?",
          a: "We enforce idempotency keys at API boundaries, strict state-machine transitions, distributed locks where appropriate, and automated double-entry ledger reconciliation jobs.",
        },
        {
          q: "Do you work with both traditional banks and early-stage fintech startups?",
          a: "Yes. We support regulated financial institutions modernizing customer channels as well as agile fintech ventures launching specialized lending, payments, or B2B financial tools.",
        },
        {
          q: "How do you approach security and regulatory compliance during builds?",
          a: "Security is embedded from architecture review onward: encrypted secrets/PII, granular RBAC, immutable audit trails, OWASP/API security validation, and clean separation of environments.",
        },
        {
          q: "Can you modernize a legacy core system without replacing it overnight?",
          a: "Yes. We build event-driven API facades and real-time operational caches around core systems so modern digital products launch rapidly while legacy transitions safely.",
        },
      ],
      finalHeading: "Financial engineering you can audit and trust",
      finalBody:
        "Quantira brings the discipline of banking domain architecture together with modern cloud velocity—empowering institutions to ship trustworthy financial experiences faster.",
      ctaHeading: "Building or modernizing a financial platform?",
      ctaBody:
        "Speak with our Banking & Fintech leadership to review your architecture, payment rails, or integration goals.",
    },
  },
  {
    slug: "data-analytics",
    title: "Data & Analytics",
    summary: "Bring reporting and operational data together with governed pipelines, clearer metrics, and dashboards teams can use.",
    icon: "/assets/shapes/sg-data.svg",
    photo: STOCK_PHOTOS.coffeeDesk.src,
    photoAlt: STOCK_PHOTOS.coffeeDesk.alt,
    subItems: ["DATA ENGINEERING", "DATA GOVERNANCE", "BUSINESS INTELLIGENCE"],
    detail: {
      slug: "data-analytics",
      tag: "DATA & ANALYTICS",
      headline: "Data pipelines and reporting teams can rely on",
      lead: "Combine data from ERP, CRM and operational systems in a reporting environment with consistent definitions and access controls.",
      whyHeading: "Make reporting easier to reconcile",
      whyIntro: "Reliable reporting starts with a clear view of where data comes from, who owns it and how it changes.",
      whyBullets: [
        "Document sources, definitions and ownership",
        "Connect source systems through repeatable data pipelines",
        "Validate key reports against their source records",
      ],
      whyOutro: "Agree on metric definitions and reporting priorities before building dashboards.",
      procHeading: "How we approach data projects",
      processSteps: [
        { title: "Inventory data sources", description: "Review the systems, reporting requirements and access constraints." },
        { title: "Build and validate pipelines", description: "Connect sources and reconcile the outputs with known records." },
        { title: "Hand over reporting", description: "Document the refresh schedule, access model and ownership." },
      ],
      benHeading: "What teams can improve",
      benefits: [
        { title: "Consistent reporting", description: "Share metric definitions across teams and document them where reports are used." },
        { title: "Clear ownership", description: "Identify the people accountable for source data and reporting changes." },
      ],
      benQuote: "Reporting should make it easy to trace a number to its source.",
      whoHeading: "Who this is for",
      whoList: ["Finance and operations teams reconciling reports across systems", "IT teams consolidating reporting pipelines"],
      priceHeading: "",
      priceSubheading: "",
      tiers: [],
      pricingNote: "",
      faqs: [
        { q: "Where do we start?", a: "Start with the reports your team relies on most and the systems that feed them." },
      ],
      finalHeading: "Build around the decisions your team makes",
      finalBody: "A focused first engagement can establish a reporting baseline and identify where automation will help.",
      ctaHeading: "Discuss your reporting priorities",
      ctaBody: "Tell us which systems and reports you need to bring together.",
    },
  },
];
