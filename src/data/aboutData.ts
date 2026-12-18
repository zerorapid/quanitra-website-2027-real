import { STOCK_PHOTOS } from "./stockPhotos.ts";
export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
  image: string;
  metric: string;
}

export interface FounderProfile {
  name: string;
  role: string;
  bio: string;
  portrait: string;
  focusAreas: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  photo: string;
}

export interface PrincipleAward {
  year: string;
  title: string;
  description: string;
  badge: string;
  illustration: string;
}

export const ABOUT_HERO = {
  title: "Technology that connects your operations.",
  photo: STOCK_PHOTOS.team.src,
  photoAlt: STOCK_PHOTOS.team.alt,
  summary:
    "Quantira Technologies helps businesses connect enterprise IT, payments, and digital operations. The company was registered in Hyderabad in 2007 and adopted its current name and leadership in 2026.",
};

export const ABOUT_BACKGROUND = {
  tag: "WHO WE ARE",
  headline: "Enterprise technology, payments, and digital delivery.",
  description:
    "Our Hyderabad team works across enterprise applications, software development, payments integrations, data, and managed technology services.",
};

export const ABOUT_TIMELINE: TimelineEntry[] = [
  {
    year: "2007",
    title: "Incorporated in Hyderabad",
    description: "The company was incorporated in Hyderabad on 28 June 2007.",
    image: "/media/4YAJmIVfDICwSiikfhxy52uCcs.jpg",
    metric: "28 June 2007",
  },
  {
    year: "2018",
    title: "India–UAE Expansion",
    description: "Opened cross-border delivery corridors serving Middle East enterprises.",
    image: "/media/Ey0MWTdOSAWsMH9qIbpoKdpQtA.jpg",
    metric: "2 Operating Hubs",
  },
  {
    year: "2020",
    title: "Cloud-Native Resilience",
    description: "Shifted client ERP and payment systems to zero-downtime cloud.",
    image: "/media/BE46BFaeht7pM2saHmSBq5bIOY.jpg",
    metric: "99.95% Uptime SLA",
  },
  {
    year: "2023",
    title: "200+ Live Deployments",
    description: "Scaled production launches across commerce, real estate, and fintech.",
    image: "/media/tP9hr4BAzeuYiZey5xPUA7eekQ8.jpeg",
    metric: "200+ Systems Shipped",
  },
  {
    year: "2026",
    title: "Relaunched as Quantira",
    description: "The company adopted the Quantira Technologies name under a new leadership team.",
    image: STOCK_PHOTOS.office.src,
    metric: "4 Founding Principals",
  },
  {
    year: "TODAY",
    title: "Six Practices. One Roof.",
    description: "109+ specialists delivering Cloud, Oracle, fintech, data, and digital marketing.",
    image: STOCK_PHOTOS.review.src,
    metric: "109+ Specialists",
  },
];

export const ABOUT_MISSION_VISION = {
  tag: "PURPOSE & DIRECTION",
  headline: "Clarity today. Scale tomorrow.",
  bannerImage: "/assets/illustrations/quantira-engineering.svg",
  mission: {
    label: "Mission",
    title: "Our Mission",
    body: "Turn complex Oracle ERP, banking, cloud, and data systems into reliable platforms that are effortless to operate.",
  },
  vision: {
    label: "Vision",
    title: "Our Vision",
    body: "Be the benchmark engineering partner across India and the UAE where dependable technology accelerates growth.",
  },

};

export const SCALE_VALUES = [
  {
    letter: "S",
    title: "STEWARDSHIP",
    tag: "24/7 Ownership",
    description: "Principals stay accountable from kickoff through live production.",
  },
  {
    letter: "C",
    title: "CLARITY",
    tag: "Written-First",
    description: "Clear blueprints, timelines, and pricing before code begins.",
  },
  {
    letter: "A",
    title: "ADAPTABILITY",
    tag: "Zero Disruption",
    description: "Modernize legacy Oracle and cloud systems without ripping apart core operations.",
  },
  {
    letter: "L",
    title: "LEADERSHIP",
    tag: "50+ Yrs Combined",
    description: "Senior architects guide every build—never handed off to juniors.",
  },
  {
    letter: "E",
    title: "EXECUTION",
    tag: "Measured ROI",
    description: "Success measured in uptime, faster cycles, and revenue impact.",
  },
];

// Names, roles, and portraits follow the public Quantira About page.
export const FOUNDING_LEADERS = {
  murthy: {
    name: "Mantha S Murthy",
    role: "Managing Director & Founder",
    bio: "Mantha focuses on reliable technology delivery, digital transformation, and platforms that can grow with the business. Quantira’s public profile highlights his Oracle and ERP delivery experience in the Middle East.",
    portrait: "/media/leadership/mantha-s-murthy.jpg",
    focusAreas: ["Technology strategy", "Digital transformation", "Oracle and ERP delivery"],
  },
  srikanth: {
    name: "Sompalli Srikanth",
    role: "Co-Founder",
    bio: "Srikanth focuses on technology execution and operational excellence, helping teams build reliable digital platforms.",
    portrait: "/media/leadership/sompalli-srikanth.jpg",
    focusAreas: ["Technology delivery", "Operational excellence", "Digital platforms"],
  },
  siddiq: {
    name: "Mohammed Siddiq",
    role: "Co-Founder",
    bio: "Mohammed focuses on digital innovation, business technology strategy, and technology that supports business growth.",
    portrait: "/media/leadership/mohammed-siddiq.jpg",
    focusAreas: ["Digital innovation", "Business technology strategy"],
  },
  rao: {
    name: "M L N Kameswara Rao",
    role: "Co-Founder",
    bio: "Kameswara Rao focuses on enterprise applications, fintech infrastructure, and digital platforms that improve business operations.",
    portrait: "/media/leadership/kameswara-rao.jpg",
    focusAreas: ["Enterprise applications", "Fintech infrastructure", "Digital platforms"],
  },
} satisfies Record<string, FounderProfile>;

export const ABOUT_FOUNDERS: FounderProfile[] = Object.values(FOUNDING_LEADERS);

export const ABOUT_TEAM: TeamMember[] = [
  {
    name: "Leander Cray",
    role: "PRINCIPAL ENTERPRISE CONSULTANT",
    photo: "/media/SHQx3cS5jjoTB3FWrJPrQiLZVI.jpeg",
  },
  {
    name: "Ivar Crest",
    role: "LEAD DATA ARCHITECT",
    photo: "/media/d5E7D5zwnhqZZYL6iyF6Et0zHg.jpeg",
  },
  {
    name: "Orien Kael",
    role: "HEAD OF FINTECH SYSTEMS",
    photo: "/media/nHeYfv0KuqVkhOMzyPqfJeDtqTU.jpeg",
  },
  {
    name: "Jarek Quinlan",
    role: "DIRECTOR OF DIGITAL GROWTH",
    photo: "/media/y9c90VuoTjzP6AGhSluaXCFGoU.jpeg",
  },
];

export const ABOUT_AWARDS: PrincipleAward[] = [
  {
    year: "01",
    title: "Written Architecture First",
    description: "Complete systems & security blueprint delivered before build starts.",
    badge: "/assets/shapes/sg-blueprint.svg",
    illustration: "/assets/illustrations/quantira-engineering.svg",
  },
  {
    year: "02",
    title: "Principal Ownership",
    description: "The senior architects who scope your build stay until launch.",
    badge: "/assets/shapes/sg-team.svg",
    illustration: "/assets/illustrations/quantira-collaboration.svg",
  },
  {
    year: "03",
    title: "Verified Delivery",
    description: "Automated CI checks, acceptance tests, and weekly milestones.",
    badge: "/assets/shapes/sg-standards.svg",
    illustration: "/assets/illustrations/quantira-analytics.svg",
  },
  {
    year: "04",
    title: "24/7 Stewardship",
    description: "Managed L1–L3 operations and runbooks built for your team.",
    badge: "/assets/shapes/sg-stewardship.svg",
    illustration: "/assets/illustrations/quantira-security.svg",
  },
];
